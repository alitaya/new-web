import type { ReactNode } from 'react'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminTopbar from '@/components/admin/AdminTopbar'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions)

  // Login page: no shell needed — middleware handles redirect
  if (!session) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen text-white">
        {children}
      </div>
    )
  }

  return (
    <div
      dir="rtl"
      className="bg-[#0a0a0a] text-white min-h-screen flex"
      style={{ fontFamily: 'var(--font-vazirmatn, Vazirmatn, sans-serif)' }}
    >
      {/* Sidebar — fixed, right side (RTL native) */}
      <AdminSidebar role={session.user.role} />

      {/* Main content — offset by sidebar width on desktop */}
      <div className="flex-1 flex flex-col min-h-screen lg:mr-64 transition-all">
        <AdminTopbar user={session.user} />
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
