'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { BlogPost } from '@prisma/client'

interface Props {
  post?: BlogPost
}

export default function BlogPostForm({ post }: Props) {
  const router = useRouter()
  const isEdit = !!post

  const [title,       setTitle]       = useState(post?.title ?? '')
  const [content,     setContent]     = useState(post?.content ?? '')
  const [excerpt,     setExcerpt]     = useState(post?.excerpt ?? '')
  const [tags,        setTags]        = useState((post?.tags as string[])?.join(', ') ?? '')
  const [isPublished, setIsPublished] = useState(post?.isPublished ?? false)
  const [loading,     setLoading]     = useState(false)
  const [error,       setError]       = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const body = {
      title,
      content,
      excerpt:     excerpt || undefined,
      tags:        tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      isPublished,
    }

    const url    = isEdit ? `/api/admin/blog/${post!.id}` : '/api/admin/blog'
    const method = isEdit ? 'PATCH' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    })

    setLoading(false)

    if (res.ok) {
      router.push('/admin/blog')
      router.refresh()
    } else {
      const data = await res.json()
      setError(data.error ?? 'خطا در ذخیره‌سازی')
    }
  }

  const inputClass = 'w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors'
  const labelClass = 'text-gray-400 text-sm block mb-1'

  return (
    <form onSubmit={handleSubmit} className="bg-[#111] border border-[#1f1f1f] rounded-xl p-6 space-y-5">
      {error && (
        <div className="bg-red-900/30 border border-red-700 text-red-300 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>عنوان *</label>
        <input required value={title} onChange={e => setTitle(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>خلاصه</label>
        <textarea rows={2} value={excerpt} onChange={e => setExcerpt(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>محتوا *</label>
        <textarea required rows={14} value={content} onChange={e => setContent(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>تگ‌ها (جدا با ویرگول)</label>
        <input value={tags} onChange={e => setTags(e.target.value)} className={inputClass} placeholder="پوست, مراقبت, آرایش" />
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" checked={isPublished} onChange={e => setIsPublished(e.target.checked)} className="w-4 h-4 accent-[#C9A96E]" />
        <span className="text-gray-300 text-sm">انتشار فوری</span>
      </label>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#C9A96E] hover:bg-[#b8955a] disabled:opacity-50 text-black font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          {loading ? 'در حال ذخیره...' : isEdit ? 'ذخیره تغییرات' : 'ایجاد پست'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white border border-[#333] px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          انصراف
        </button>
      </div>
    </form>
  )
}
