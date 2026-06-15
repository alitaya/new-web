'use client'

import { useState } from 'react'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import SectionTitle from '@/components/SectionTitle'

type Category = 'همه' | 'مجلسی' | 'شب' | 'فانتزی' | 'سفارشی‌دوزی'

const categories: Category[] = ['همه', 'مجلسی', 'شب', 'فانتزی', 'سفارشی‌دوزی']

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('همه')

  const filtered =
    activeCategory === 'همه'
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 to-green-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.1),transparent_70%)]" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">کالکشن‌ها</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            مجموعه‌ای از طراحی‌های اختصاصی آتلیه melifa_collection
          </p>
          <div className="mt-4 inline-block bg-pistachio/10 border border-pistachio/30 text-pistachio text-sm px-5 py-2 rounded-full">
            قیمت پس از مشاوره و انتخاب جزئیات اعلام می‌شود.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-pistachio text-white shadow-lg shadow-pistachio/30 scale-105'
                  : 'bg-white text-gray-700 hover:bg-pistachio/10 hover:text-pistachio border border-gray-200'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <span className="mr-2 text-white/80">({filtered.length})</span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-6xl mb-4">🪡</p>
            <p className="text-xl font-bold">محصولی در این دسته‌بندی یافت نشد</p>
          </div>
        )}
      </div>
    </div>
  )
}
