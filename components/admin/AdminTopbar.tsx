'use client'

import { signOut } from 'next-auth/react'

interface Props {
  user: { name?: string | null; email?: string | null; role: string }
}

export default function AdminTopbar({ user }: Props) {
  return (
    <header className="h-14 bg-[#111] border-b border-[#1f1f1f] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      {/* Spacer for mobile hamburger button */}
      <div className="w-10 lg:hidden" />

      <div className="flex items-center gap-3 mr-auto">
        <div className="text-right hidden sm:block">
          <p className="text-white text-sm font-medium leading-none">{user.name ?? user.email}</p>
          <p className="text-gray-500 text-xs mt-0.5">{user.email}</p>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="text-gray-400 hover:text-red-400 text-sm transition-colors border border-[#333] hover:border-red-700 rounded-lg px-3 py-1.5 whitespace-nowrap"
        >
          خروج
        </button>
      </div>
    </header>
  )
}
