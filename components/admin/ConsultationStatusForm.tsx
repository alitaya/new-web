'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  id:            string
  currentStatus: string
}

const STATUSES = [
  { value: 'PENDING',     label: 'در انتظار' },
  { value: 'IN_PROGRESS', label: 'در جریان' },
  { value: 'COMPLETED',   label: 'تکمیل شده' },
  { value: 'CANCELLED',   label: 'لغو شده' },
]

export default function ConsultationStatusForm({ id, currentStatus }: Props) {
  const router  = useRouter()
  const [status, setStatus] = useState(currentStatus)
  const [saving, setSaving] = useState(false)

  async function save(newStatus: string) {
    setSaving(true)
    setStatus(newStatus)
    await fetch(`/api/admin/consultations/${id}`, {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ status: newStatus }),
    })
    setSaving(false)
    router.refresh()
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {STATUSES.map(s => (
        <button
          key={s.value}
          onClick={() => save(s.value)}
          disabled={saving || s.value === status}
          className={`px-3 py-1 rounded-lg text-xs transition-colors disabled:cursor-default ${
            s.value === status
              ? 'bg-[#C9A96E] text-black font-semibold'
              : 'bg-[#1a1a1a] text-gray-400 hover:text-white border border-[#333]'
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
