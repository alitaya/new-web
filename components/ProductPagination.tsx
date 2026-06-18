'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface ProductPaginationProps {
  page: number
  totalPages: number
}

export default function ProductPagination({ page, totalPages }: ProductPaginationProps) {
  const router = useRouter()
  const params = useSearchParams()

  if (totalPages <= 1) return null

  const go = (p: number) => {
    const sp = new URLSearchParams(params.toString())
    sp.set('page', String(p))
    router.push(`/collections?${sp.toString()}`)
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-16">
      <button
        onClick={() => go(page - 1)}
        disabled={page <= 1}
        className="w-10 h-10 border border-[#C9A84C]/20 text-[#0F0E0D]/50 hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
      >
        ›
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
        <button
          key={p}
          onClick={() => go(p)}
          className={`w-10 h-10 text-sm transition-colors ${
            p === page
              ? 'bg-[#C9A84C] text-white'
              : 'border border-[#C9A84C]/20 text-[#0F0E0D]/50 hover:border-[#C9A84C] hover:text-[#C9A84C]'
          }`}
        >
          {p.toLocaleString('fa-IR')}
        </button>
      ))}

      <button
        onClick={() => go(page + 1)}
        disabled={page >= totalPages}
        className="w-10 h-10 border border-[#C9A84C]/20 text-[#0F0E0D]/50 hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
      >
        ‹
      </button>
    </div>
  )
}
