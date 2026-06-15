'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/data/products'

interface ProductCardProps {
  product: Product
}

const categoryColors: Record<string, string> = {
  'مجلسی': 'bg-rose-100/90 text-rose-700',
  'شب': 'bg-purple-100/90 text-purple-700',
  'فانتزی': 'bg-amber-100/90 text-amber-700',
  'سفارشی‌دوزی': 'bg-green-100/90 text-green-700',
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 hover:border-pistachio/30 transition-all duration-500 hover:-translate-y-1">

      {/* Image area */}
      <div className="relative h-80 overflow-hidden">
        {/* TODO: The <Image> below uses the real photo. To swap a photo, update the image path in data/products.ts */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExYTFhIi8+PC9zdmc+"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-tr from-pistachio/0 via-pistachio/0 to-pistachio/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Shimmer sweep on hover */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

        {/* Category badge */}
        <div className="absolute top-4 right-4">
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm ${categoryColors[product.category] || 'bg-gray-100/90 text-gray-700'}`}>
            {product.category}
          </span>
        </div>

        {/* Bottom overlay: product name */}
        <div className="absolute bottom-0 right-0 left-0 p-5">
          <h3 className="text-white font-black text-xl leading-tight group-hover:text-pistachio-light transition-colors duration-300">
            {product.name}
          </h3>
        </div>

        {/* Zoom icon on hover */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <Link
            href="/custom-order"
            className="bg-pistachio/10 hover:bg-pistachio text-pistachio-dark hover:text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-md hover:shadow-pistachio/30"
          >
            درخواست مشابه این مدل
          </Link>
          <span className="text-xs text-gray-400">قیمت پس از مشاوره</span>
        </div>
      </div>
    </div>
  )
}
