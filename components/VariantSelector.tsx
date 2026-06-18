'use client'

import { useState } from 'react'

interface Variant {
  id: string
  name: string
  sku: string
  price: number
  comparePrice?: number | null
  stock: number
  volume?: string | null
  colorHex?: string | null
  gradient: string | null
  isDefault: boolean
}

interface VariantSelectorProps {
  variants: Variant[]
  onVariantChange?: (variant: Variant) => void
}

export default function VariantSelector({ variants, onVariantChange }: VariantSelectorProps) {
  const defaultVariant = variants.find(v => v.isDefault) ?? variants[0]
  const [selected, setSelected] = useState<Variant>(defaultVariant)

  const select = (v: Variant) => {
    setSelected(v)
    onVariantChange?.(v)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/40">رنگ / نوع</span>
        <span className="text-xs text-[#0F0E0D]/60">{selected.name}</span>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {variants.map(v => (
          <button
            key={v.id}
            onClick={() => select(v)}
            title={v.name}
            className={`relative transition-all duration-200 ${
              selected.id === v.id
                ? 'ring-2 ring-[#C9A84C] ring-offset-2'
                : 'hover:ring-1 hover:ring-[#C9A84C]/50 hover:ring-offset-1'
            }`}
          >
            {v.colorHex ? (
              <span
                className="block w-8 h-8"
                style={{ backgroundColor: v.colorHex }}
              />
            ) : (
              <span
                className="block w-8 h-8 text-[9px] flex items-center justify-center text-white/80 font-light px-1 leading-none text-center"
                style={{ background: `linear-gradient(${v.gradient ?? '135deg, #c9a84c, #8b6914'})` }}
              >
                {v.name.split(' ')[0]}
              </span>
            )}
            {v.stock === 0 && (
              <span className="absolute inset-0 bg-white/60 flex items-center justify-center">
                <span className="w-full h-px bg-[#0F0E0D]/30 rotate-45 block" />
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="border-t border-[#C9A84C]/15 pt-5 space-y-2">
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-light text-[#0F0E0D]">
            {selected.price.toLocaleString('fa-IR')}
          </span>
          <span className="text-sm text-[#0F0E0D]/50">تومان</span>
          {selected.comparePrice && selected.comparePrice > selected.price && (
            <span className="text-sm text-[#0F0E0D]/30 line-through">
              {selected.comparePrice.toLocaleString('fa-IR')}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4 text-xs text-[#0F0E0D]/40">
          <span>کد: {selected.sku}</span>
          {selected.volume && <span>{selected.volume}</span>}
          <span className={selected.stock > 0 ? 'text-green-600' : 'text-red-500'}>
            {selected.stock > 0 ? `موجود (${selected.stock})` : 'ناموجود'}
          </span>
        </div>
      </div>
    </div>
  )
}
