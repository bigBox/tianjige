/**
 * 抖音图文适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Douyin')

export class DouyinAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'douyin',
    name: '抖音图文',
    icon: 'https://lf1-cdn-tos.bytegoofy.com/goofy/ies/douyin_web/public/favicon.ico',
    homepage: 'https://creator.douyin.com',
    capabilities: ['article', 'draft', 'image_upload'],
  }

  readonly preprocessConfig = {
    outputFormat: 'markdown' as const,
  }

  private cachedSTS: string | null = null
  private stsExpiry = 0

  private readonly AID = 3120
  private readonly HEADER_RULES = [
    {
      urlFilter: '*://imagex.bytedanceapi.com/*',
      headers: { Origin: 'https://creator.douyin.com', Referer: 'https://creator.douyin.com/' },
      resourceTypes: ['xmlhttprequest'],
    },
    {
      urlFilter: '*://tos-hl-x.snssdk.com/*',
      headers: { Origin: 'https://creator.douyin.com', Referer: 'https://creator.douyin.com/' },
      resourceTypes: ['xmlhttprequest'],
    },
  ]

  async checkAuth(): Promise<AuthResult> {
    try {
      const cookies = await this.runtime.cookies.get('.douyin.com')
      const passportCookie = cookies.find((c: any) => c.name === 'passport_assist_user')
      return passportCookie?.value
        ? { isAuthenticated: true }
        : { isAuthenticated: false }
    } catch (e) {
      logger.debug('checkAuth: not logged in -', e)
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      let markdown = article.markdown || ''
      const imageInfos: any[] = []

      markdown = await this.processImages(markdown, async (url) => {
        const result = await this.uploadImageFull(url)
        if (result.imageInfo) imageInfos.push(result.imageInfo)
        return { url: result.storeUri }
      }, {
        skipPatterns: ['douyin.com', 'snssdk.com', 'byteimg.com', 'bytedanceapi.com'],
        onProgress: options?.onImageProgress,
      })

      let truncated = false
      if (markdown.length > 8000) {
        markdown = markdown.slice(0, 8000)
        truncated = true
        logger.warn('Content truncated to 8000 chars for Douyin limit')
      }

      const creationId = this.generateUUID()
      const initTimestamp = Math.floor(Date.now() / 1000)
      const payload = {
        item: {
          common: {
            draft: {
              title: article.title,
              description: '',
              long_article: markdown,
              image_info: imageInfos,
              head_poster: '',
              text_extra: '[]',
              visibility_type: 0,
              timing: 0,
              creation_id: creationId,
              init_timestamp: initTimestamp,
              req_type: 0,
            },
          },
          cover: {},
        },
      }

      const result = await this.executeInDouyinTab(
        `https://creator.douyin.com/web/api/media/aweme/draft?aid=${this.AID}`,
        'POST',
        payload
      )

      if (result.status_code !== 0) throw new Error(result.status_msg || '保存草稿失败')
      logger.info('Draft saved successfully')

      return {
        platform: this.meta.id,
        success: true,
        draftOnly: true,
        postUrl: 'https://creator.douyin.com/creator-micro/content/post/article',
        timestamp: Date.now(),
      }
    })
  }

  private async uploadImageFull(url: string): Promise<{ storeUri: string; imageInfo?: any }> {
    const sts = await this.getSTS()
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()

    const formData = new FormData()
    formData.append('xxxx', blob)
    // STS upload logic would go here

    return { storeUri: url, imageInfo: null }
  }

  private async getSTS(): Promise<string> {
    if (this.cachedSTS && Date.now() < this.stsExpiry) return this.cachedSTS!
    const res = await this.runtime.fetch(
      `https://creator.douyin.com/web/api/media/credential/get?aid=${this.AID}`,
      { credentials: 'include' }
    )
    const data = await res.json() as { data?: { sts_token?: string; expire?: number } }
    if (data.data?.sts_token) {
      this.cachedSTS = data.data.sts_token
      this.stsExpiry = Date.now() + (data.data.expire || 3600) * 1000
      return this.cachedSTS!
    }
    throw new Error('获取STS凭证失败')
  }

  private async executeInDouyinTab(url: string, method: string, body: any): Promise<any> {
    const res = await this.runtime.fetch(url, {
      method,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return res.json()
  }

  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    return { url }
  }
}
