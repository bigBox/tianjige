/**
 * 搜狐焦点适配器
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('SohuFocus')

export class SohuFocusAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'sohufocus', name: '搜狐焦点',
    icon: 'https://mp.focus.cn/favicon.ico',
    homepage: 'https://mp.focus.cn/fe/index.html#/info/draft',
    capabilities: ['article', 'draft', 'image_upload'],
  }
  readonly preprocessConfig = { outputFormat: 'html' as const }

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await (await this.runtime.fetch('https://mp-fe-pc.focus.cn/user/status', { credentials: 'include' })).json()
      if (res.data?.uid) {
        return { isAuthenticated: true, userId: res.data.uid, username: res.data.accountName }
      }
      return { isAuthenticated: false, error: '未登录' }
    } catch (e) {
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const blob = await (await this.runtime.fetch(url)).blob()
    const formData = new FormData()
    formData.append('image', blob, `${Date.now()}.jpg`)
    const res = await (await this.runtime.fetch('https://mp-fe-pc.focus.cn/common/image/upload?type=2', { method: 'POST', credentials: 'include', body: formData })).json()
    if (res.code !== 200) throw new Error('图片上传失败')
    return { url: `https://t-img.51f.com/sh740wsh${res.data}` }
  }

  async publish(article: Article): Promise<SyncResult> {
    const timestamp = Date.now()
    try {
      let html = article.html || article.markdown || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url))
      html = html.replace(/>\s+</g, '><')

      const res = await (await this.runtime.fetch('https://mp-fe-pc.focus.cn/news/info/publishNewsInfo', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectIds: [],
          newsBasic: { id: '', cityId: 0, title: article.title, category: 1, headImg: '', newsAbstract: '', isGuide: 0, status: 4 },
          newsContent: { content: html },
          videoIds: [],
        }),
      })).json()
      if (!res.data?.id) throw new Error('发布失败')
      return { platform: this.meta.id, success: true, postId: res.data.id, postUrl: `https://mp.focus.cn/fe/index.html#/info/subinfo/${res.data.id}`, draftOnly: true, timestamp }
    } catch (e) {
      return { platform: this.meta.id, success: false, error: (e as Error).message, timestamp }
    }
  }
}
