/**
 * 简书适配器
 * 从 Chrome 扩展提取逆向还原
 */
import { CodeAdapter, type ImageUploadResult } from '../../code-adapter'
import type { Article, AuthResult, SyncResult, PlatformMeta } from '../../../types'
import type { PublishOptions } from '../../../types'
import { createLogger } from '../../../lib/logger'

const logger = createLogger('Jianshu')

export class JianshuAdapter extends CodeAdapter {
  readonly meta: PlatformMeta = {
    id: 'jianshu',
    name: '简书',
    icon: 'https://www.jianshu.com/favicon.ico',
    homepage: 'https://www.jianshu.com',
    capabilities: ['article', 'draft', 'image_upload', 'categories'],
  }

  readonly preprocessConfig = {
    outputFormat: 'html' as const,
  }

  private defaultNotebookId: string | null = null
  private preferredNoteType: 'markdown' | 'plain' = 'plain'

  private readonly HEADER_RULES = [
    {
      urlFilter: '*://www.jianshu.com/*',
      headers: { Origin: 'https://www.jianshu.com', Referer: 'https://www.jianshu.com/writer' },
      resourceTypes: ['xmlhttprequest'],
    },
  ]

  async checkAuth(): Promise<AuthResult> {
    try {
      const res = await this.runtime.fetch(
        'https://www.jianshu.com/settings/basic.json',
        { method: 'GET', credentials: 'include' }
      )
      const data = await res.json() as { nickname?: string; preferred_note_type?: string; avatar?: string }
      if (data.nickname) {
        this.preferredNoteType = data.preferred_note_type === 'markdown' ? 'markdown' : 'plain'
        logger.debug('preferred_note_type:', this.preferredNoteType)
        return {
          isAuthenticated: true,
          username: data.nickname,
          avatar: data.avatar,
        }
      }
      return { isAuthenticated: false }
    } catch (e) {
      logger.debug('checkAuth: not logged in -', e)
      return { isAuthenticated: false, error: (e as Error).message }
    }
  }

  private async getNotebooks(): Promise<Array<{ id: string }>> {
    const res = await this.runtime.fetch(
      'https://www.jianshu.com/author/notebooks',
      { method: 'GET', credentials: 'include', headers: { Accept: 'application/json' } }
    )
    return res.json()
  }

  private async getDefaultNotebookId(): Promise<string> {
    if (this.defaultNotebookId) return this.defaultNotebookId
    const notebooks = await this.getNotebooks()
    if (notebooks.length === 0) throw new Error('没有可用的文集')
    this.defaultNotebookId = notebooks[0].id
    return this.defaultNotebookId
  }

  async publish(article: Article, options?: PublishOptions): Promise<SyncResult> {
    return this.withHeaderRules(this.HEADER_RULES, async () => {
      logger.info('Starting publish...')
      await this.checkAuth()
      const notebookId = await this.getDefaultNotebookId()

      // Create draft
      const draftRes = await this.runtime.fetch(
        'https://www.jianshu.com/author/notes',
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ at_bottom: false, notebook_id: notebookId, title: article.title }),
        }
      )
      const draft = await draftRes.json() as { id?: string }
      if (!draft.id) throw new Error('创建草稿失败')
      const noteId = draft.id
      logger.debug('Draft created:', noteId)

      // Prepare content
      let content: string
      if (this.preferredNoteType === 'markdown') {
        content = article.markdown || ''
      } else {
        content = article.html || ''
        content = await this.processImages(content, url => this.uploadImageByUrl(url), options)
      }

      // Update draft content
      const updateRes = await this.runtime.fetch(
        `https://www.jianshu.com/author/notes/${noteId}`,
        {
          method: 'PUT',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            at_bottom: false,
            note: { id: noteId, title: article.title, content, autosave_control: 1 },
          }),
        }
      )
      const updateData = await updateRes.json() as { id?: string }
      if (!updateData.id) throw new Error('更新草稿失败')

      return {
        platform: this.meta.id,
        success: true,
        postId: noteId,
        postUrl: `https://www.jianshu.com/p/${noteId}`,
        draftOnly: true,
        timestamp: Date.now(),
      }
    })
  }

  async uploadImageByUrl(url: string): Promise<ImageUploadResult> {
    const imgRes = await this.runtime.fetch(url)
    const blob = await imgRes.blob()
    const ext = url.match(/\.(png|jpg|jpeg|gif|webp)/i)?.[1] || 'png'
    const formData = new FormData()
    formData.append('file', blob, `image_${Date.now()}.${ext}`)
    formData.append('token', '')
    formData.append('app_key', '')
    formData.append('synchronous', 'true')

    const res = await this.runtime.fetch('https://upload.jianshu.io/upload_images', {
      method: 'POST',
      body: formData,
    })
    const data = await res.json() as { url?: string }
    if (!data.url) throw new Error('图片上传失败')
    return { url: data.url }
  }
}
