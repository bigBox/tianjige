/**
 * 小红书适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Xiaohongshu')

export class XiaohongshuAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'xiaohongshu',
    name: '小红书',
    icon: 'https://www.xiaohongshu.com/favicon.ico',
    homepage: 'https://creator.xiaohongshu.com',
    capabilities: ['article', 'draft', 'image_upload'],
  }

  private userId: string | null = null

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await this.runtime.fetch(
        'https://creator.xiaohongshu.com/api/creator/user/profile',
        { credentials: 'include' }
      )
      const data = await res.json() as { data?: { nickname?: string; imageb?: string; user_id?: string } }
      if (data.data?.nickname) {
        this.userId = data.data.user_id || null
        return {
          isAuthenticated: true,
          username: data.data.nickname,
          avatar: data.data.imageb,
        }
      }
      return { isAuthenticated: false }
    } catch (e) {
      logger.debug('checkAuth failed:', e)
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    logger.info('Starting publish to Xiaohongshu...')
    const timestamp = Date.now()

    try {
      const auth = await this.checkAuth()
      if (!auth.isAuthenticated) throw new Error('未登录小红书')

      let html = article.html || article.markdown || ''
      html = await this.processImages(html, url => this.uploadImageByUrl(url), {
        skipPatterns: ['xiaohongshu.com', 'xhscdn.com'],
        onProgress: options?.onImageProgress,
      })

      const body = {
        note: {
          title: article.title,
          desc: html,
          type: 'normal',
          note_private: false,
        },
      }

      const res = await this.runtime.fetch(
        'https://creator.xiaohongshu.com/api/creator/note/create',
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      )
      const data = await res.json() as { code?: number; data?: { note_id?: string }; msg?: string }
      if (data.code !== 0) throw new Error(data.msg || '发布失败')

      return {
        platform: this.meta.id,
        success: true,
        postId: data.data?.note_id,
        postUrl: data.data?.note_id ? `https://www.xiaohongshu.com/explore/${data.data.note_id}` : undefined,
        draftOnly: false,
        timestamp,
      }
    } catch (e) {
      return {
        platform: this.meta.id,
        success: false,
        error: (e as Error).message,
        timestamp,
      }
    }
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const formData = new FormData()
    formData.append('file', blob, `image_${Date.now()}.jpg`)

    const res = await this.runtime.fetch(
      'https://creator.xiaohongshu.com/api/upload/image',
      { method: 'POST', body: formData }
    )
    const data = await res.json() as { data?: { url?: string } }
    if (!data.data?.url) throw new Error('图片上传失败')
    return { url: data.data.url }
  }
}
