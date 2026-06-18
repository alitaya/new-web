import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import type { OrderStatus } from '@prisma/client'

export const dynamic = 'force-dynamic'

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING:    'در انتظار',
  CONFIRMED:  'تأیید شده',
  PROCESSING: 'در حال پردازش',
  SHIPPED:    'ارسال شده',
  DELIVERED:  'تحویل داده شده',
  CANCELLED:  'لغو شده',
  REFUNDED:   'برگشت وجه',
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  PENDING:    'bg-yellow-900/40 text-yellow-400',
  CONFIRMED:  'bg-blue-900/40 text-blue-400',
  PROCESSING: 'bg-purple-900/40 text-purple-400',
  SHIPPED:    'bg-indigo-900/40 text-indigo-400',
  DELIVERED:  'bg-green-900/40 text-green-400',
  CANCELLED:  'bg-red-900/40 text-red-400',
  REFUNDED:   'bg-gray-800 text-gray-400',
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { page?: string; status?: string }
}) {
  const page   = Math.max(1, Number(searchParams.page ?? 1))
  const status = searchParams.status as OrderStatus | undefined
  const limit  = 20

  const where = status ? { status } : {}

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      skip:    (page - 1) * limit,
      take:    limit,
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { items: true } } },
    }),
    prisma.order.count({ where }),
  ])

  const statuses = Object.keys(STATUS_LABELS) as OrderStatus[]

  return (
    <div>
      <h1 className="text-xl font-semibold text-white mb-6">سفارش‌ها</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        <a href="/admin/orders" className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${!status ? 'bg-[#C9A96E] text-black font-semibold' : 'bg-[#1a1a1a] text-gray-400 hover:text-white'}`}>
          همه
        </a>
        {statuses.map(s => (
          <a
            key={s}
            href={`/admin/orders?status=${s}`}
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${status === s ? 'bg-[#C9A96E] text-black font-semibold' : 'bg-[#1a1a1a] text-gray-400 hover:text-white'}`}
          >
            {STATUS_LABELS[s]}
          </a>
        ))}
      </div>

      <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-[#1f1f1f] text-gray-400">
              <th className="text-right px-4 py-3 font-medium">شماره</th>
              <th className="text-right px-4 py-3 font-medium">مبلغ</th>
              <th className="text-right px-4 py-3 font-medium">آیتم‌ها</th>
              <th className="text-right px-4 py-3 font-medium">وضعیت</th>
              <th className="text-right px-4 py-3 font-medium">تاریخ</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-b border-[#1a1a1a] hover:bg-[#151515] transition-colors">
                <td className="px-4 py-3 text-gray-300 text-xs font-mono" dir="ltr">{o.orderNumber}</td>
                <td className="px-4 py-3 text-white">{o.total.toLocaleString('fa-IR')} ت</td>
                <td className="px-4 py-3 text-gray-400">{o._count.items}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[o.status]}`}>
                    {STATUS_LABELS[o.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">
                  {new Date(o.createdAt).toLocaleDateString('fa-IR')}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="text-[#C9A96E] hover:text-[#b8955a] text-xs">
                    جزئیات
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="text-center text-gray-500 py-10">سفارشی یافت نشد</p>
        )}
        </div>
      </div>
    </div>
  )
}
