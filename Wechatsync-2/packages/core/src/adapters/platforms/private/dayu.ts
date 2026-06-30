/**
 * 大鱼号适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('DaYu')

export class DaYuAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'dayu',
    name: '大鱼号',
    icon: 'https://image.uc.cn/s/uae/g/1v/images/index/favicon.ico',
    homepage: 'https://mp.dayu.com/dashboard/account/profile',
    capabilities: ['article', 'draft', 'image_upload'],
  }

  readonly preprocessConfig = { outputFormat: 'html' as const }

  private cacheMeta: { utoken?: string; uploadSign?: string; uid?: string; title?: string; avatar?: string } | null = null
  private uploadedImages: string[] = []

  private readonly HEADER_RULES = [
    { urlFilter: '*://mp.dayu.com/*', headers: { Origin: 'https://mp.dayu.com', Referer: 'https://mp.dayu.com/' }, resourceTypes: ['xmlhttprequest'] },
    { urlFilter: '*://ns.dayu.com/*', headers: { Origin: 'https://mp.dayu.com', Referer: 'https://mp.dayu.com/' }, resourceTypes: ['xmlhttprequest'] },
  ]

  async checkAuth(): Promise<AuthResult> {
    try {
      const html = await (await this.runtime.fetch('https://mp.dayu.com/dashboard/index', { method: 'GET', credentials: 'include' })).text()
      const marker = 'var globalConfig = '
      const idx = html.indexOf(marker)
      if (idx === -1) return { isAuthenticated: false }

      const endIdx = html.indexOf('var G = {', idx)
      const configStr = html.substring(idx + marker.length, endIdx)
      const config = this.parseGlobalConfig(configStr)
      if (!config?.utoken) return { isAuthenticated: false }

      this.cacheMeta = {
        utoken: config.utoken,
        uploadSign: config.nsImageUploadSign,
        uid: config.wmid,
        title: config.weMediaName,
        avatar: (config.wmAvator?.indexOf('http') ?? -1) > -1 ? config.wmAvator : `https:${config.wmAvator}`,
      }
      return {
        isAuthenticated: true,
        userId: this.cacheMeta.uid,
        username: this.cacheMeta.title,
        avatar: this.cacheMeta.avatar,
      }
    } catch (e) {
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  private parseGlobalConfig(str: string): Record<string, string> | null {
    try {
      let cleaned = str.trim().replace(/;$/, '')
        .replace(/'/g, '"')
        .replace(/(\w+):/g, '"$1":')
        .replace(/,\s*}/g, '}')
        .replace(/,\s*]/g, ']')
      return JSON.parse(cleaned)
    } catch {
      const result: Record<string, string> = {}
      const patterns: [string, RegExp][] = [
        ['utoken', /utoken['":\s]+['"]([^'"]+)['"]/],
        ['nsImageUploadSign', /nsImageUploadSign['":\s]+['"]([^'"]+)['"]/],
        ['wmid', /wmid['":\s]+['"]([^'"]+)['"]/],
        ['weMediaName', /weMediaName['":\s]+['"]([^'"]+)['"]/],
        ['wmAvator', /wmAvator['":\s]+['"]([^'"]+)['"]/],
      ]
      for (const [key, regex] of patterns) {
        const match = str.match(regex)
        if (match) result[key] = match[1]
      }
      return Object.keys(result).length > 0 ? result : null
    }
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      if (!this.cacheMeta) {
        const auth = await this.checkAuth()
        if (!auth.isAuthenticated) throw new Error('请先登录大鱼号')
      }

      let html = article.html || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url), {
        skipPatterns: ['dayu.com', 'uc.cn'],
        onProgress: options?.onImageProgress,
      })

      const body = {
        title: article.title,
        content: html,
        source: '1',
        cover: '',
        digest: '',
        tag: '',
        column_id: '',
      }

      const ts = Date.now()
      const res = await this.runtime.fetch(
        `https://mp.dayu.com/dashboard/article/create?_=${ts}`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            title: article.title,
            content: html,
            source: '1',
            cover: '',
            digest: '',
            tag: '',
            column_id: '',
            utoken: this.cacheMeta!.utoken!,
          } as any),
        }
      )
      const data = await res.json() as { code?: number; message?: string; data?: { article_id?: string } }
      if (data.code !== 0) throw new Error(data.message || '发布失败')

      return {
        platform: this.meta.id,
        success: true,
        postId: data.data?.article_id,
        draftOnly: false,
        timestamp: ts,
      }
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const formData = new FormData()
    formData.append('file', blob, `image_${Date.now()}.jpg`)

    const res = await this.runtime.fetch('https://ns.dayu.com/upload', {
      method: 'POST',
      headers: { 'X-Upload-Sign': this.cacheMeta?.uploadSign || '' },
      body: formData,
    })
    const data = await res.json() as { url?: string }
    if (!data.url) throw new Error('图片上传失败')
    return { url: data.url }
  }
}
