/**
 * 什么值得买适配器
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('SMZDM')

export class SmzdmAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'smzdm', name: '什么值得买',
    icon: 'https://www.smzdm.com/favicon.ico',
    homepage: 'https://post.smzdm.com/tougao/',
    capabilities: ['article', 'draft', 'image_upload'],
  }
  readonly preprocessConfig = { outputFormat: 'html' as const, removeLinks: true }

  private readonly HEADER_RULES = [
    { urlFilter: '*://post.smzdm.com/*', headers: { Origin: 'https://post.smzdm.com', Referer: 'https://post.smzdm.com/' }, resourceTypes: ['xmlhttprequest'] },
  ]
  private _currentArticleId: string | null = null

  private isWAFResponse(text: string): boolean { return text.includes('WAF') || text.includes('SLB') }

  private async fetchWithRetry(url: string, init: any, retries = 5): Promise<Response> {
    const headers = { ...init.headers }
    for (let i = 1; i <= retries; i++) {
      const res = await this.runtime.fetch(url, { ...init, headers })
      const text = await res.clone().text()
      if (!this.isWAFResponse(text)) return new Response(text, { status: res.status, statusText: res.statusText, headers: res.headers })
      logger.warn(`WAF challenge on attempt ${i}/${retries}: ${url}`)
      if (i < retries) await new Promise(r => setTimeout(r, 1500 * i))
    }
    throw new Error('请求被 WAF 拦截，请稍后重试')
  }

  async checkAuth(): Promise<AuthResult> {
    try {
      const text = await (await this.fetchWithRetry('https://post.smzdm.com/tougao/', { credentials: 'include' })).text()
      if (!text.includes('release-new')) return { isAuthenticated: false, error: '未登录' }
      const nameMatch = text.match(/class="user-name[^"]*"[^>]*>([^<]+)</) || text.match(/nickname['"]\s*:\s*['"]([^'"]+)/)
      const avatarMatch = text.match(/class="user-avatar[^"]*"[^>]*src="([^"]+)"/) || text.match(/avatar['"]\s*:\s*['"]([^'"]+)/)
      return { isAuthenticated: true, username: nameMatch?.[1]?.trim(), avatar: avatarMatch?.[1] }
    } catch (e) {
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  private async createNewArticle(): Promise<string> {
    const text = await (await this.fetchWithRetry('https://post.smzdm.com/tougao/', { credentials: 'include' })).text()
    const match = text.match(/href="\/edit\/([^"]+)"\s+class="release-new"/) || text.match(/class="release-new"[^>]*href="\/edit\/([^"]+)"/)
    if (!match) throw new Error('无法创建新文章，请确认已登录什么值得买')
    return match[1]
  }

  async publish(article: Article, _options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      const articleId = await this.createNewArticle()
      this._currentArticleId = articleId
      let html = article.html || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url), { skipPatterns: ['smzdm.com'] })

      const body = new URLSearchParams({
        post_title: article.title, content: html, csrf_token: '', step: 'create', post_format: 'article',
      })
      const res = await this.fetchWithRetry(`https://post.smzdm.com/edit/${articleId}`, {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      const data = await res.json() as { error_code?: number; msg?: string; data?: { ping_url?: string } }
      if (data.error_code !== 0) throw new Error(data.msg || '发布失败')
      return { platform: this.meta.id, success: true, postUrl: data.data?.ping_url, draftOnly: false, timestamp: Date.now() }
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    if (!this._currentArticleId) throw new Error('上传图片需要先创建文章')
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const formData = new FormData()
    formData.append('imgFile', blob, 'WU_FILE_0')
    formData.append('type', blob.type || 'image/png')
    formData.append('article_id', this._currentArticleId)

    const res = await this.runtime.fetch('https://post.smzdm.com/upload/img', { method: 'POST', body: formData })
    const data = await res.json() as { data?: { url?: string } }
    if (!data.data?.url) throw new Error('图片上传失败')
    return { url: data.data.url }
  }
}
