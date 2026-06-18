import { prisma } from '@/lib/prisma'
import ConsultationStatusForm from '@/components/admin/ConsultationStatusForm'
import type { ConsultationStatus } from '@prisma/client'

export const dynamic = 'force-dynamic'

const STATUS_LABELS: Record<ConsultationStatus, string> = {
  PENDING:     'در انتظار',
  IN_PROGRESS: 'در جریان',
  COMPLETED:   'تکمیل شده',
  CANCELLED:   'لغو شده',
}

const STATUS_COLORS: Record<ConsultationStatus, string> = {
  PENDING:     'bg-yellow-900/40 text-yellow-400',
  IN_PROGRESS: 'bg-blue-900/40 text-blue-400',
  COMPLETED:   'bg-green-900/40 text-green-400',
  CANCELLED:   'bg-gray-800 text-gray-500',
}

export default async function AdminConsultationsPage({
  searchParams,
}: {
  searchParams: { page?: string; status?: string }
}) {
  const page   = Math.max(1, Number(searchParams.page ?? 1))
  const status = searchParams.status as ConsultationStatus | undefined
  const limit  = 20

  const where = status ? { status } : {}

  const [consultations, total] = await Promise.all([
    prisma.consultationRequest.findMany({
      where,
      skip:    (page - 1) * limit,
      take:    limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.consultationRequest.count({ where }),
  ])

  const statuses = Object.keys(STATUS_LABELS) as ConsultationStatus[]

  return (
    <div>
      <h1 className="text-xl font-semibold text-white mb-6">مشاوره‌ها ({total})</h1>

      <div className="flex gap-2 mb-4 flex-wrap">
        <a
          href="/admin/consultations"
          className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${!status ? 'bg-[#C9A96E] text-black font-semibold' : 'bg-[#1a1a1a] text-gray-400 hover:text-white'}`}
        >
          همه
        </a>
        {statuses.map(s => (
          <a
            key={s}
            href={`/admin/consultations?status=${s}`}
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${status === s ? 'bg-[#C9A96E] text-black font-semibold' : 'bg-[#1a1a1a] text-gray-400 hover:text-white'}`}
          >
            {STATUS_LABELS[s]}
          </a>
        ))}
      </div>

      <div className="space-y-3">
        {consultations.map(c => (
          <div key={c.id} className="bg-[#111] border border-[#1f1f1f] rounded-xl p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-white font-medium">{c.name}</p>
                <p className="text-gray-400 text-sm">{c.phone}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[c.status]}`}>
                {STATUS_LABELS[c.status]}
              </span>
            </div>
            {c.skinType && (
              <p className="text-gray-400 text-sm mb-3">{c.skinType}</p>
            )}
            {c.message && (
              <p className="text-gray-500 text-xs mb-3 line-clamp-2">{c.message}</p>
            )}
            <ConsultationStatusForm id={c.id} currentStatus={c.status} />
          </div>
        ))}

        {consultations.length === 0 && (
          <p className="text-center text-gray-500 py-10">موردی یافت نشد</p>
        )}
      </div>
    </div>
  )
}
