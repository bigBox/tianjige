/**
 * 网易号适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Netease')

export class NeteaseAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'netease',
    name: '网易号',
    icon: 'https://static.ws.126.net/163/f2e/news/yxybd_pc/resource/static/share-icon.png',
    homepage: 'https://mp.163.com/#/article-publish',
    capabilities: ['article', 'draft', 'image_upload'],
  }

  readonly preprocessConfig = { outputFormat: 'html' as const, convertTablesToText: true }

  private accountInfo: any = null
  private readonly HEADER_RULES = [
    { urlFilter: '*://mp.163.com/*', headers: { Origin: 'https://mp.163.com', Referer: 'https://mp.163.com/subscribe_v4/index.html' }, resourceTypes: ['xmlhttprequest'] },
  ]

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await this.get(`https://mp.163.com/wemedia/navinfo.do?_=${Date.now()}`)
      logger.debug('checkAuth response:', res)
      if (res.code === 1 && res.data?.tid) {
        this.accountInfo = res.data
        return { isAuthenticated: true, userId: res.data.tid, username: res.data.tname, avatar: res.data.icon }
      }
      return { isAuthenticated: false }
    } catch (e) {
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  private async fetchUrsToken(): Promise<string> {
    const res = await this.runtime.fetch('https://mp.163.com/wemedia/urs/getUrsToken.do', { credentials: 'include' })
    const data = await res.json() as { data?: string }
    return data.data || ''
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      if (!this.accountInfo) {
        const auth = await this.checkAuth()
        if (!auth.isAuthenticated) throw new Error('请先登录网易号')
      }

      let html = article.html || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url), {
        skipPatterns: ['126.net', '163.com', 'netease.com'],
        onProgress: options?.onImageProgress,
      })

      const ursToken = await this.fetchUrsToken()
      const { tid, realUserId = '' } = this.accountInfo
      const ts = Date.now()

      const params = new URLSearchParams({
        wemediaId: tid,
        articleId: '-1',
        title: article.title,
        content: html,
        cover: 'threeImg',
        operation: 'saveDraft',
        scheduled: '0',
        ursToken,
        onlineState: '1',
        picUrl: '',
        original: '0',
        subjectId: '',
      })

      const res = await this.runtime.fetch(
        `https://mp.163.com/wemedia/article/status/api/publishV2.do?_=${ts}&wemediaId=${tid}&realUserId=${encodeURIComponent(realUserId)}`,
        { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params }
      )
      const data = await res.json() as { code?: number; message?: string }

      return {
        platform: this.meta.id,
        success: data.code === 1,
        error: data.code !== 1 ? (data.message || '发布失败') : undefined,
        draftOnly: true,
        timestamp: ts,
      }
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const formData = new FormData()
    formData.append('file', blob, `image_${Date.now()}.jpg`)
    formData.append('type', blob.type || 'image/jpeg')

    const res = await this.runtime.fetch('https://mp.163.com/wemedia/attachment/upload.do', {
      method: 'POST', credentials: 'include', body: formData,
    })
    const data = await res.json() as { data?: string }
    if (!data.data) throw new Error('图片上传失败')
    return { url: data.data }
  }
}
