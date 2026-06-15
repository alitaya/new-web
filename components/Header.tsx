'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/collections', label: 'کالکشن‌ها' },
  { href: '/custom-order', label: 'سفارش اختصاصی' },
  { href: '/about', label: 'درباره ما' },
  { href: '/gallery', label: 'گالری مشتریان' },
  { href: '/faq', label: 'سوالات متداول' },
  { href: '/contact', label: 'تماس' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-pistachio/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Text logo — luxury fashion house style */}
        <Link href="/" className="group flex flex-col items-start leading-none select-none">
          <span
            className={`font-serif tracking-[0.35em] uppercase text-base md:text-lg font-light transition-colors duration-300 group-hover:text-pistachio ${
              scrolled ? 'text-gray-900' : 'text-white'
            }`}
            style={{ fontFamily: 'Georgia, "Times New Roman", serif', letterSpacing: '0.35em' }}
          >
            Melifa
          </span>
          <span
            className={`text-[9px] tracking-[0.28em] uppercase font-light transition-colors duration-300 mt-0.5 ${
              scrolled ? 'text-gray-400' : 'text-white/60'
            } group-hover:text-pistachio/70`}
            style={{ letterSpacing: '0.28em' }}
          >
            Collection
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 hover:text-pistachio relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-pistachio after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/custom-order"
            className="bg-pistachio hover:bg-pistachio-dark text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 whitespace-nowrap"
          >
            رزرو مشاوره
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors ${
            scrolled ? 'text-gray-900' : 'text-white'
          }`}
          aria-label="منو"
        >
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-screen' : 'max-h-0'
        } bg-white/95 backdrop-blur-xl border-t border-pistachio/20`}
      >
        <nav className="flex flex-col gap-0 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-800 font-medium py-3 border-b border-gray-100 hover:text-pistachio transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/custom-order"
            onClick={() => setMenuOpen(false)}
            className="mt-4 bg-pistachio text-white font-bold text-center py-3 rounded-full hover:bg-pistachio-dark transition-colors"
          >
            رزرو مشاوره
          </Link>
        </nav>
      </div>
    </header>
  )
}
