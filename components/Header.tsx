'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'خانه' },
  { href: '/collections', label: 'کالکشن' },
  { href: '/blog', label: 'مجله' },
  { href: '/routine-finder', label: 'روتین‌یاب' },
  { href: '/consultation', label: 'مشاوره' },
  { href: '/about', label: 'درباره ما' },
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
          ? 'bg-[#FAF7F2]/90 backdrop-blur-xl shadow-sm border-b border-[#C9A84C]/15'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <Link href="/" className="group flex flex-col items-start leading-none select-none">
          <span
            className={`tracking-[0.4em] uppercase text-sm font-light transition-colors duration-300 serif ${
              scrolled ? 'text-[#0F0E0D]' : 'text-white'
            } group-hover:text-[#C9A84C]`}
          >
            Melifa
          </span>
          <span
            className={`text-[8px] tracking-[0.3em] uppercase font-light transition-colors duration-300 mt-0.5 ${
              scrolled ? 'text-[#C9A84C]' : 'text-white/50'
            }`}
          >
            Cosmetics
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11px] tracking-[0.2em] font-light transition-colors duration-300 hover:text-[#C9A84C] relative after:absolute after:bottom-0 after:right-0 after:w-0 after:h-px after:bg-[#C9A84C] after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? 'text-[#0F0E0D]/70' : 'text-white/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/consultation"
            className="border border-[#C9A84C] text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase px-5 py-2.5 hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
          >
            مشاوره رایگان
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors ${
            scrolled ? 'text-[#0F0E0D]' : 'text-white'
          }`}
          aria-label="منو"
        >
          <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-screen' : 'max-h-0'
        } bg-[#FAF7F2]/97 backdrop-blur-xl border-t border-[#C9A84C]/10`}
      >
        <nav className="flex flex-col px-6 py-6 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#0F0E0D]/70 text-sm py-3 border-b border-[#C9A84C]/10 hover:text-[#C9A84C] transition-colors tracking-wide"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/consultation"
            onClick={() => setMenuOpen(false)}
            className="mt-5 bg-[#C9A84C] text-white text-center text-[10px] tracking-[0.3em] uppercase py-3.5 hover:bg-[#8B6914] transition-colors"
          >
            مشاوره رایگان
          </Link>
        </nav>
      </div>
    </header>
  )
}
