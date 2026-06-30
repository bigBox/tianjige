/**
 * 一点号适配器
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Yidian')

export class YidianAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'yidian', name: '一点号',
    icon: 'https://www.yidianzixun.com/favicon.ico',
    homepage: 'https://mp.yidianzixun.com',
    capabilities: ['article', 'draft', 'image_upload'],
  }
  readonly preprocessConfig = { outputFormat: 'html' as const, removeLinks: true }
  private mpCode: string | null = null

  private getHeaders(contentType?: string): Record<string, string> {
    const headers: Record<string, string> = { Accept: 'application/json, text/plain, */*' }
    if (contentType) headers['Content-Type'] = contentType
    if (this.mpCode) headers['x-mp-code'] = this.mpCode
    return headers
  }

  private async ensureMpCode(): Promise<void> {
    if (!this.mpCode) {
      await this.checkAuth()
      if (!this.mpCode) logger.warn('mpCode not found, requests may fail')
    }
  }

  async checkAuth(): Promise<AuthResult> {
    try {
      const html = await (await this.runtime.fetch('https://mp.yidianzixun.com', { credentials: 'include' })).text()
      const scriptMatch = html.match(/<script id="__val_"[^>]*>([\s\S]*?)<\/script>/)
      if (!scriptMatch) return { isAuthenticated: false, error: '未找到用户数据' }

      const configStr = scriptMatch[1]
      const mpCodeMatch = configStr.match(/window\.mpcode\s*=\s*['"]([a-f0-9]+)['"]/)
      if (mpCodeMatch) { this.mpCode = mpCodeMatch[1]; logger.debug('mpCode:', this.mpCode) }

      const userMatch = configStr.match(/window\.mpuser\s*=\s*(\{[\s\S]*?\});/)
      if (!userMatch) return { isAuthenticated: false, error: '未登录' }
      try {
        const user = JSON.parse(userMatch[1])
        return user.id
          ? { isAuthenticated: true, userId: user.id, username: user.media_name, avatar: user.media_pic }
          : { isAuthenticated: false, error: '未登录' }
      } catch { return { isAuthenticated: false, error: '解析用户数据失败' } }
    } catch (e) { return { isAuthenticated: false, error: (e as Error).message } }
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    await this.ensureMpCode()
    try {
      const res = await (await this.runtime.fetch(
        `https://mp.yidianzixun.com/api/getImageFromUrl?src=${encodeURIComponent(url)}`,
        { credentials: 'include', headers: this.getHeaders() }
      )).json() as { status?: string; inner_addr?: string }
      if (res.status === 'success' && res.inner_addr) return { url: res.inner_addr }
    } catch {}
    const blob = await (await this.runtime.fetch(url)).blob()
    const ext = url.match(/\.(png|jpg|jpeg|gif|webp)/i)?.[1] || 'png'
    const formData = new FormData()
    formData.append('upfile', blob, `image_${Date.now()}.${ext}`)
    const res = await (await this.runtime.fetch('https://mp.yidianzixun.com/upload?action=uploadimage', {
      method: 'POST', credentials: 'include', headers: this.getHeaders(), body: formData,
    })).json() as { status?: string; url?: string }
    if (!res.url) throw new Error('图片上传失败')
    return { url: res.url }
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    const timestamp = Date.now()
    try {
      await this.ensureMpCode()
      let html = article.html || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url), { skipPatterns: ['yidianzixun.com'], onProgress: options?.onImageProgress })

      const body = { title: article.title, content: html, abstract: '', source_type: 1, pic_url: '', tag: '', column_id: '' }
      const res = await (await this.runtime.fetch('https://mp.yidianzixun.com/api/article/publish', {
        method: 'POST', credentials: 'include',
        headers: this.getHeaders('application/json'),
        body: JSON.stringify(body),
      })).json() as { status?: string; message?: string; data?: { id?: string } }
      if (res.status !== 'success') throw new Error(res.message || '发布失败')
      return { platform: this.meta.id, success: true, postId: res.data?.id, draftOnly: false, timestamp }
    } catch (e) {
      return { platform: this.meta.id, success: false, error: (e as Error).message, timestamp }
    }
  }
}
