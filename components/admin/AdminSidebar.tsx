'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { AdminRole } from '@prisma/client'

interface NavItem {
  href:  string
  label: string
  icon:  string
  roles: AdminRole[]
}

const NAV: NavItem[] = [
  { href: '/admin',               label: 'داشبورد',    icon: '◉', roles: ['SUPER_ADMIN','ADMIN','EDITOR','SUPPORT'] },
  { href: '/admin/products',      label: 'محصولات',    icon: '◈', roles: ['SUPER_ADMIN','ADMIN','EDITOR'] },
  { href: '/admin/blog',          label: 'بلاگ',       icon: '✎', roles: ['SUPER_ADMIN','ADMIN','EDITOR'] },
  { href: '/admin/consultations', label: 'مشاوره‌ها',  icon: '◎', roles: ['SUPER_ADMIN','ADMIN','SUPPORT'] },
  { href: '/admin/orders',        label: 'سفارش‌ها',   icon: '◫', roles: ['SUPER_ADMIN','ADMIN','SUPPORT'] },
  { href: '/admin/payments',      label: 'پرداخت‌ها',  icon: '◳', roles: ['SUPER_ADMIN','ADMIN'] },
  { href: '/admin/users',         label: 'کاربران',    icon: '◷', roles: ['SUPER_ADMIN','ADMIN'] },
  { href: '/admin/seo',           label: 'SEO',        icon: '◈', roles: ['SUPER_ADMIN','ADMIN'] },
]

export default function AdminSidebar({ role }: { role: AdminRole }) {
  const pathname  = usePathname()
  const [open, setOpen] = useState(false)

  const allowed = NAV.filter(n => n.roles.includes(role))

  const NavLinks = () => (
    <>
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[#1f1f1f] flex items-center justify-between">
        <div>
          <span className="text-[#C9A96E] font-bold tracking-widest text-lg">MELIFA</span>
          <span className="text-gray-500 text-xs block mt-0.5">پنل مدیریت</span>
        </div>
        {/* Close button – mobile only */}
        <button
          className="lg:hidden text-gray-500 hover:text-white text-xl leading-none"
          onClick={() => setOpen(false)}
          aria-label="بستن منو"
        >
          ✕
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {allowed.map(item => {
          const isActive = item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-[#C9A96E]/10 text-[#C9A96E] font-medium'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Role badge */}
      <div className="px-6 py-4 border-t border-[#1f1f1f]">
        <span className="text-xs text-gray-600 uppercase tracking-wider">{role}</span>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        className="lg:hidden fixed top-4 right-4 z-50 bg-[#111] border border-[#2a2a2a] text-[#C9A96E] w-10 h-10 rounded-lg flex items-center justify-center text-lg"
        onClick={() => setOpen(true)}
        aria-label="باز کردن منو"
      >
        ☰
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar — fixed right, always visible on lg, slide-in on mobile */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-64
          bg-[#111] border-l border-[#1f1f1f] z-40
          flex flex-col
          transition-transform duration-200
          ${open ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}
      >
        <NavLinks />
      </aside>
    </>
  )
}
