'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/data/products'

// TODO: To change which dresses appear in the carousel, reorder products in data/products.ts
const carouselItems = products.slice(0, 5)

export default function FeaturedCarousel() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback((index: number) => {
    if (animating) return
    setAnimating(true)
    setActive(index)
    setTimeout(() => setAnimating(false), 600)
  }, [animating])

  const next = useCallback(() => {
    goTo((active + 1) % carouselItems.length)
  }, [active, goTo])

  const prev = useCallback(() => {
    goTo((active - 1 + carouselItems.length) % carouselItems.length)
  }, [active, goTo])

  // Auto-advance every 5s
  useEffect(() => {
    const t = setTimeout(next, 5000)
    return () => clearTimeout(t)
  }, [next])

  const current = carouselItems[active]

  return (
    <section className="section-padding bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section label */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-pistachio" />
            <span className="text-pistachio text-sm tracking-widest">کالکشن ویژه</span>
            <div className="w-8 h-px bg-pistachio" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            لباس‌های برگزیده آتلیه
          </h2>
        </div>

        {/* Main carousel */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[520px]">

          {/* Left — large image */}
          <div className="relative h-[420px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl">
            {carouselItems.map((item, i) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
              >
                {/* TODO: Image source from /public/images/ — update path in data/products.ts */}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            ))}

            {/* Nav arrows */}
            <button
              onClick={prev}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-pistachio/80 backdrop-blur-sm border border-white/20 hover:border-pistachio flex items-center justify-center transition-all duration-300 text-white"
              aria-label="قبلی"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/40 hover:bg-pistachio/80 backdrop-blur-sm border border-white/20 hover:border-pistachio flex items-center justify-center transition-all duration-300 text-white"
              aria-label="بعدی"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Right — info panel */}
          <div className={`transition-all duration-500 ${animating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
            {/* Category */}
            <span className="inline-block text-xs font-bold bg-pistachio/20 text-pistachio px-4 py-1.5 rounded-full mb-4 border border-pistachio/30">
              {current.category}
            </span>

            {/* Name */}
            <h3 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              {current.name}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {current.description}
            </p>

            {/* Divider */}
            <div className="w-16 h-0.5 bg-pistachio mb-8 rounded-full" />

            {/* Custom order note */}
            <p className="text-sm text-gray-500 mb-6">
              قیمت پس از مشاوره و انتخاب جزئیات اعلام می‌شود.
            </p>

            {/* CTA */}
            <Link
              href="/custom-order"
              className="inline-block bg-pistachio hover:bg-pistachio-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(143,186,106,0.4)] hover:scale-105"
            >
              درخواست مشابه این مدل
            </Link>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {carouselItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => goTo(i)}
              className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                i === active
                  ? 'w-16 h-16 ring-2 ring-pistachio ring-offset-2 ring-offset-gray-950 opacity-100 scale-105'
                  : 'w-12 h-12 opacity-50 hover:opacity-80 hover:scale-105'
              }`}
              aria-label={item.name}
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
