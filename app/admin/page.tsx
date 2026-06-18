import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

async function getStats() {
  const [products, blogPosts, consultations, orders, pendingOrders, revenue] = await Promise.all([
    prisma.product.count(),
    prisma.blogPost.count({ where: { isPublished: true } }),
    prisma.consultationRequest.count({ where: { status: 'PENDING' } }),
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.transaction.aggregate({ where: { status: 'SUCCESS' }, _sum: { amount: true } }),
  ])

  return {
    products,
    blogPosts,
    consultations,
    orders,
    pendingOrders,
    revenue: revenue._sum.amount ?? 0,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { label: 'محصولات',        value: stats.products,                                        color: 'from-yellow-600/20 to-yellow-600/5',  border: 'border-yellow-600/30' },
    { label: 'مشاوره‌های جدید', value: stats.consultations,                                   color: 'from-blue-600/20 to-blue-600/5',      border: 'border-blue-600/30'   },
    { label: 'سفارش‌های انتظار',value: stats.pendingOrders,                                   color: 'from-orange-600/20 to-orange-600/5',  border: 'border-orange-600/30' },
    { label: 'کل سفارش‌ها',     value: stats.orders,                                          color: 'from-purple-600/20 to-purple-600/5',  border: 'border-purple-600/30' },
    { label: 'پست‌های منتشر',   value: stats.blogPosts,                                       color: 'from-green-600/20 to-green-600/5',    border: 'border-green-600/30'  },
    { label: 'درآمد (تومان)',   value: stats.revenue.toLocaleString('fa-IR'),                 color: 'from-[#C9A96E]/20 to-[#C9A96E]/5',   border: 'border-[#C9A96E]/30'  },
  ]

  return (
    <div>
      <h1 className="text-xl font-semibold text-white mb-6">داشبورد</h1>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(card => (
          <div
            key={card.label}
            className={`bg-gradient-to-br ${card.color} border ${card.border} rounded-xl p-5`}
          >
            <p className="text-gray-400 text-sm">{card.label}</p>
            <p className="text-white text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-[#111] border border-[#1f1f1f] rounded-xl p-5">
        <h2 className="text-white font-semibold mb-4">خلاصه</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          سیستم در حال اجرا است. از منوی سمت راست به بخش‌های مختلف دسترسی داشته باشید.
        </p>
      </div>
    </div>
  )
}
