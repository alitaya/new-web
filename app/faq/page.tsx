'use client'

import { useState } from 'react'
import Link from 'next/link'
import { faqs } from '@/data/faqs'

const categoryOrder = ['محصولات', 'خرید و ارسال', 'مشاوره']

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('همه')

  const categories = ['همه', ...categoryOrder]
  const filtered = activeCategory === 'همه' ? faqs : faqs.filter(f => f.category === activeCategory)

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">راهنما</span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', fontWeight: 200 }}>
          سوالات متداول
        </h1>
        <p className="text-white/30 text-xs tracking-widest">هر چیزی که می‌خواهید بدانید</p>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-3xl mx-auto px-6 flex gap-0 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] tracking-[0.3em] uppercase px-5 py-4 whitespace-nowrap border-b-2 transition-all duration-200 ${
                activeCategory === cat
                  ? 'border-[#C9A84C] text-[#C9A84C]'
                  : 'border-transparent text-[#0F0E0D]/40 hover:text-[#0F0E0D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ list */}
      <section className="bg-[#FAF7F2] py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <div className="divide-y divide-[#C9A84C]/10">
            {filtered.map((faq) => (
              <details key={faq.id} className="group py-6 cursor-pointer">
                <summary className="flex items-center justify-between text-[#0F0E0D] text-sm font-medium list-none gap-4">
                  <span>{faq.question}</span>
                  <span className="text-[#C9A84C] text-xl leading-none flex-shrink-0 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="mt-4 pe-8 space-y-2">
                  {faq.category && (
                    <span className="text-[#C9A84C] text-[8px] tracking-[0.35em] uppercase">{faq.category}</span>
                  )}
                  <p className="text-[#0F0E0D]/55 text-sm leading-loose">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Still questions */}
      <section className="bg-[#0F0E0D] py-24 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-6">هنوز سوال دارید؟</span>
        <h2 className="text-white mb-6" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', fontWeight: 200 }}>
          با ما صحبت کنید
        </h2>
        <p className="text-white/30 text-sm mb-10 max-w-sm mx-auto">
          کارشناسان melifa آماده پاسخ به هر سوال درباره محصولات و پوست‌تان هستند
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/consultation" className="btn-gold">مشاوره رایگان</Link>
          <Link href="/contact" className="btn-outline-gold">تماس با ما</Link>
        </div>
      </section>
    </>
  )
}
