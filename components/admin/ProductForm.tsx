'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { Product, Category, ProductVariant } from '@prisma/client'

type ProductWithVariants = Product & { variants: ProductVariant[] }

interface Props {
  product?:   ProductWithVariants
  categories: Category[]
}

export default function ProductForm({ product, categories }: Props) {
  const router = useRouter()
  const isEdit = !!product

  const [name,        setName]        = useState(product?.name ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [howToUse,    setHowToUse]    = useState(product?.howToUse ?? '')
  const [categoryId,  setCategoryId]  = useState(product?.categoryId ?? '')
  const [isActive,    setIsActive]    = useState(product?.isActive ?? true)
  const [isFeatured,  setIsFeatured]  = useState(product?.isFeatured ?? false)
  const [loading,     setLoading]     = useState(false)
  const [error,       setError]       = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const body = {
      name,
      description:     description || undefined,
      howToUse:        howToUse    || undefined,
      categoryId,
      isActive,
      isFeatured,
    }

    const url    = isEdit ? `/api/admin/products/${product!.id}` : '/api/admin/products'
    const method = isEdit ? 'PATCH' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    })

    setLoading(false)

    if (res.ok) {
      router.push('/admin/products')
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
        <label className={labelClass}>نام محصول *</label>
        <input required value={name} onChange={e => setName(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>دسته‌بندی *</label>
        <select required value={categoryId} onChange={e => setCategoryId(e.target.value)} className={inputClass}>
          <option value="">انتخاب کنید</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div>
        <label className={labelClass}>توضیحات</label>
        <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label className={labelClass}>طرز استفاده</label>
        <textarea rows={3} value={howToUse} onChange={e => setHowToUse(e.target.value)} className={inputClass} />
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} className="w-4 h-4 accent-[#C9A96E]" />
          <span className="text-gray-300 text-sm">فعال</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="w-4 h-4 accent-[#C9A96E]" />
          <span className="text-gray-300 text-sm">ویژه</span>
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#C9A96E] hover:bg-[#b8955a] disabled:opacity-50 text-black font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          {loading ? 'در حال ذخیره...' : isEdit ? 'ذخیره تغییرات' : 'ایجاد محصول'}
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
