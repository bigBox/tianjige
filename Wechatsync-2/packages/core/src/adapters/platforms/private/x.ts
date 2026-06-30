/**
 * X (Twitter) 适配器
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('XAdapter')

export class XAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'x', name: 'X (Twitter)',
    icon: 'https://abs.twimg.com/favicons/twitter.3.ico',
    homepage: 'https://x.com/compose/articles',
    capabilities: ['article', 'draft', 'image_upload'],
  }

  private userInfo: any = null
  private csrfToken: string | null = null
  private readonly GUEST_TOKEN = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs=1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA'

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await this.runtime.fetch('https://x.com/i/api/1.1/account/verify_credentials.json', {
        credentials: 'include',
        headers: {
          Authorization: `Bearer ${this.GUEST_TOKEN}`,
          'X-Csrf-Token': this.csrfToken || 'undefined',
          'X-Twitter-Auth-Type': 'OAuth2Session',
        },
      })
      const data = await res.json() as { id?: string; name?: string; profile_image_url_https?: string }
      if (data.id) {
        this.userInfo = data
        return { isAuthenticated: true, userId: data.id, username: data.name, avatar: data.profile_image_url_https }
      }
      return { isAuthenticated: false }
    } catch (e) {
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  async publish(article: Article): Promise<SyncResult> {
    const timestamp = Date.now()
    try {
      await this.checkAuth()
      const markdown = article.markdown || ''

      const body = {
        variables: {
          title: article.title,
          content: markdown,
          visibility: 'public',
          media_ids: [],
        },
        features: {},
        queryId: 'CreateArticle',
      }

      const res = await this.runtime.fetch('https://x.com/i/api/graphql/CreateArticle/CreateArticle', {
        method: 'POST',
        credentials: 'include',
        headers: {
          Authorization: `Bearer ${this.GUEST_TOKEN}`,
          'X-Csrf-Token': this.csrfToken || '',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })
      const data = await res.json() as { data?: { article?: { id?: string; url?: string } }; errors?: any[] }
      if (data.errors?.length) throw new Error(data.errors[0]?.message || '发布失败')
      return {
        platform: this.meta.id, success: true,
        postId: data.data?.article?.id,
        postUrl: data.data?.article?.url,
        draftOnly: false, timestamp,
      }
    } catch (e) {
      return { platform: this.meta.id, success: false, error: (e as Error).message, timestamp }
    }
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const blob = await (await this.runtime.fetch(url)).blob()
    const formData = new FormData()
    formData.append('media', blob, `image_${Date.now()}.jpg`)
    formData.append('media_category', 'tweet_image')

    const res = await this.runtime.fetch('https://upload.twitter.com/1.1/media/upload.json', {
      method: 'POST',
      credentials: 'include',
      headers: { Authorization: `Bearer ${this.GUEST_TOKEN}` },
      body: formData,
    })
    const data = await res.json() as { media_id_string?: string }
    if (!data.media_id_string) throw new Error('图片上传失败')
    return { url: `https://x.com/media/${data.media_id_string}` }
  }
}
