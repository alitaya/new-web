'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export default function ProductSearch() {
  const router = useRouter()
  const params = useSearchParams()
  const [value, setValue] = useState(params.get('search') ?? '')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setValue(params.get('search') ?? '')
  }, [params])

  const onChange = (q: string) => {
    setValue(q)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const sp = new URLSearchParams(params.toString())
      if (q) sp.set('search', q)
      else sp.delete('search')
      sp.delete('page')
      router.push(`/collections?${sp.toString()}`)
    }, 400)
  }

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="جستجو در محصولات..."
        className="w-full bg-white border border-[#C9A84C]/20 text-[#0F0E0D] text-sm px-4 py-3 pr-10 placeholder:text-[#0F0E0D]/30 focus:outline-none focus:border-[#C9A84C]/50 transition-colors"
        dir="rtl"
      />
      <svg className="absolute top-1/2 -translate-y-1/2 right-3.5 w-4 h-4 text-[#0F0E0D]/30 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
  )
}
