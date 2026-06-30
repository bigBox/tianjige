/**
 * 头条号适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Toutiao')

export class ToutiaoAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'toutiao',
    name: '头条',
    icon: 'https://sf1-ttcdn-tos.pstatp.com/obj/ttfe/pgcfe/sz/mp_logo.png',
    homepage: 'https://mp.toutiao.com/profile_v4/graphic/publish',
    capabilities: ['article', 'draft', 'image_upload', 'cover'],
  }

  readonly preprocessConfig = {
    outputFormat: 'html' as const,
    removeLinks: true,
    removeEmptyImages: true,
    removeDataAttributes: true,
    flattenNestedBold: true,
    unwrapSingleChildSpans: true,
  }

  private readonly HEADER_RULES = [
    {
      urlFilter: '*://mp.toutiao.com/*',
      headers: { Origin: 'https://mp.toutiao.com', Referer: 'https://mp.toutiao.com/profile_v4/graphic/publish' },
      resourceTypes: ['xmlhttprequest'],
    },
  ]

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await this.get('https://mp.toutiao.com/mp/agw/media/get_media_info')
      logger.debug('checkAuth response:', res)
      const user = res.data?.user
      if (user?.id) {
        return {
          isAuthenticated: true,
          userId: String(user.id),
          username: user.screen_name,
          avatar: user.https_avatar_url,
        }
      }
      return { isAuthenticated: false }
    } catch (e) {
      logger.debug('checkAuth: not logged in -', e)
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  private async getCsrfToken(): Promise<string> {
    const res = await this.runtime.fetch('https://mp.toutiao.com/ttwid/check/', {
      method: 'HEAD',
      credentials: 'include',
      headers: { 'x-secsdk-csrf-request': '1', 'x-secsdk-csrf-version': '1.2.22' },
    })
    return res.headers.get('x-ware-csrf-token') || ''
  }

  private get GIDs(): string {
    return JSON.stringify({
      content_source: 100000000402,
      content_word_cnt: 0,
      is_multi_title: 0,
      sub_titles: [],
      gd_ext: { entrance: '', from_page: 'publisher_mp', enter_from: 'PC', device_platform: 'mp', is_message: 0 },
    })
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      let html = article.html || ''
      html = html.replace(/<figure[^>]*>\s*<\/figure>/gi, '')
      html = html.replace(/\n{3,}/g, '\n\n')

      html = await this.processImages(html, url => this.uploadImageByUrl(url), {
        skipPatterns: ['pstatp.com', 'toutiao.com', 'byteimg.com'],
        onProgress: options?.onImageProgress,
      })

      html = html.replace(/<img\s+([^>]+)>/gi, '<div class="pgc-img"><img $1><p class="pgc-img-caption"></p></div>')

      const timestamp = Date.now()
      const body = {
        content: html,
        cover_medias: article.cover ? [{ type: 1, uri: article.cover }] : [],
        gid: this.GIDs,
        is_slide_cover: 0,
        original_media_type: 0,
        pgc_creation: 1,
        prompt_words: '',
        title: article.title,
      }

      const csrfToken = await this.getCsrfToken()
      const res = await this.runtime.fetch(
        `https://mp.toutiao.com/mp/agw/article/create?${timestamp}&_sig=${csrfToken}`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      )
      const data = await res.json() as { code?: number; message?: string; data?: { item_id?: string } }
      if (data.code !== 0) throw new Error(data.message || '发布失败')

      return {
        platform: this.meta.id,
        success: true,
        postId: data.data?.item_id,
        draftOnly: false,
        timestamp,
      }
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const formData = new FormData()
    formData.append('file', blob, `image_${Date.now()}.jpg`)
    formData.append('type', blob.type || 'image/jpeg')
    formData.append('x:from', 'pgc')
    formData.append('x:offline', '0')
    formData.append('x:width', '0')
    formData.append('x:height', '0')

    const csrfToken = await this.getCsrfToken()
    const res = await this.runtime.fetch(
      `https://mp.toutiao.com/mp/agw/image/upload?${Date.now()}&_sig=${csrfToken}`,
      { method: 'POST', body: formData }
    )
    const data = await res.json() as { code?: number; message?: string; data?: { web_url?: string } }
    if (data.code !== 0) throw new Error(data.message || '上传失败')
    return { url: data.data!.web_url! }
  }
}
