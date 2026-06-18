import { prisma } from '@/lib/prisma'
import type { TransactionStatus } from '@prisma/client'

export const dynamic = 'force-dynamic'

const STATUS_LABELS: Record<TransactionStatus, string> = {
  PENDING:   'در انتظار',
  SUCCESS:   'موفق',
  FAILED:    'ناموفق',
  CANCELLED: 'لغو شده',
  REFUNDED:  'برگشت وجه',
}

const STATUS_COLORS: Record<TransactionStatus, string> = {
  PENDING:   'bg-yellow-900/40 text-yellow-400',
  SUCCESS:   'bg-green-900/40 text-green-400',
  FAILED:    'bg-red-900/40 text-red-400',
  CANCELLED: 'bg-gray-800 text-gray-500',
  REFUNDED:  'bg-purple-900/40 text-purple-400',
}

export default async function AdminPaymentsPage() {
  const transactions = await prisma.transaction.findMany({
    orderBy: { createdAt: 'desc' },
    take:    100,
  })

  return (
    <div>
      <h1 className="text-xl font-semibold text-white mb-6">پرداخت‌ها</h1>

      <div className="bg-[#111] border border-[#1f1f1f] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-[#1f1f1f] text-gray-400">
              <th className="text-right px-4 py-3 font-medium">مبلغ</th>
              <th className="text-right px-4 py-3 font-medium">درگاه</th>
              <th className="text-right px-4 py-3 font-medium">وضعیت</th>
              <th className="text-right px-4 py-3 font-medium">کد پیگیری</th>
              <th className="text-right px-4 py-3 font-medium">تاریخ</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id} className="border-b border-[#1a1a1a] hover:bg-[#151515] transition-colors">
                <td className="px-4 py-3 text-white">{t.amount.toLocaleString('fa-IR')} ت</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{t.provider}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[t.status]}`}>
                    {STATUS_LABELS[t.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs font-mono" dir="ltr">{t.providerRefId ?? '—'}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">
                  {new Date(t.createdAt).toLocaleDateString('fa-IR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {transactions.length === 0 && (
          <p className="text-center text-gray-500 py-10">تراکنشی یافت نشد</p>
        )}
        </div>
      </div>
    </div>
  )
}
