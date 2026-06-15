'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/data/products'

// TODO: Reorder products in data/products.ts to control which 5 appear here
const SLIDES = products.slice(0, 5)

export default function DressCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const autoRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goTo = useCallback((i: number) => {
    const track = trackRef.current
    if (!track) return
    const target = i * track.offsetWidth
    track.scrollTo({ left: target, behavior: 'smooth' })
    setActive(i)
  }, [])

  const next = useCallback(() => goTo((active + 1) % SLIDES.length), [active, goTo])
  const prev = useCallback(() => goTo((active - 1 + SLIDES.length) % SLIDES.length), [active, goTo])

  // Sync active dot with native scroll (touch / trackpad)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const idx = Math.round(track.scrollLeft / track.offsetWidth)
      setActive(idx)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-advance every 5s
  useEffect(() => {
    autoRef.current = setTimeout(next, 5000)
    return () => { if (autoRef.current) clearTimeout(autoRef.current) }
  }, [next])

  return (
    <section className="relative h-screen overflow-hidden bg-black">
      {/* ── Track ── */}
      <div
        ref={trackRef}
        className="flex h-full overflow-x-auto"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        } as React.CSSProperties}
      >
        {SLIDES.map((dress, i) => (
          <div
            key={dress.id}
            className="relative flex-none w-screen h-full"
            style={{ scrollSnapAlign: 'start' }}
          >
            {/* Full-bleed photo */}
            <Image
              src={dress.image}
              alt={dress.name}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-top"
            />

            {/* Dark gradient — heavier at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
            {/* Left edge darkening for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30" />

            {/* ── Slide content ── */}
            <div className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-28">
              <div className="max-w-7xl mx-auto w-full px-6 md:px-14">
                {/* Category */}
                <div
                  className="flex items-center gap-3 mb-4 opacity-0 transition-all duration-700"
                  style={{ opacity: i === active ? 1 : 0, transform: i === active ? 'none' : 'translateY(12px)', transitionDelay: '200ms' }}
                >
                  <div className="w-5 h-px bg-pistachio" />
                  <span className="text-pistachio text-xs tracking-[0.4em] uppercase serif">
                    {dress.category}
                  </span>
                </div>

                {/* Dress name — huge */}
                <h2
                  className="text-white leading-none mb-5 transition-all duration-700"
                  style={{
                    fontSize: 'clamp(2.5rem, 8vw, 6.5rem)',
                    fontWeight: 300,
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? 'none' : 'translateY(20px)',
                    transitionDelay: '350ms',
                  }}
                >
                  {dress.name}
                </h2>

                {/* Description + CTA */}
                <div
                  className="flex flex-col sm:flex-row items-start gap-6 transition-all duration-700"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? 'none' : 'translateY(16px)',
                    transitionDelay: '500ms',
                  }}
                >
                  <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                    {dress.description}
                  </p>
                  <Link
                    href="/custom-order"
                    className="flex-shrink-0 inline-flex items-center gap-3 bg-pistachio text-white px-7 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-pistachio-dark transition-colors duration-300"
                  >
                    سفارش این مدل
                    <span className="text-sm">←</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide counter */}
            <div className="absolute top-28 left-6 md:left-14 text-white/30 serif text-xs tracking-widest">
              {String(i + 1).padStart(2, '0')} — {String(SLIDES.length).padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>

      {/* ── Arrow navigation ── */}
      <button
        onClick={prev}
        aria-label="قبلی"
        className="absolute right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:border-pistachio hover:bg-pistachio/20 transition-all duration-300 hidden md:flex"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="بعدی"
        className="absolute left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:border-pistachio hover:bg-pistachio/20 transition-all duration-300 hidden md:flex"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-8 inset-x-0 flex justify-center gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`اسلاید ${i + 1}`}
            className="transition-all duration-400"
            style={{
              width:  i === active ? '28px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: i === active ? 'var(--pistachio)' : 'rgba(255,255,255,0.3)',
            }}
          />
        ))}
      </div>

      {/* Swipe hint on mobile */}
      <div className="absolute bottom-16 inset-x-0 flex justify-center md:hidden">
        <span className="text-white/25 text-[10px] tracking-[0.3em] uppercase serif">
          برای دیدن بکشید
        </span>
      </div>
    </section>
  )
}
