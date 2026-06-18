'use client'

import { useState } from 'react'
import Link from 'next/link'

const SUBJECTS = ['سوال درباره محصول', 'مشاوره پوست', 'ارسال سفارش', 'همکاری', 'سایر']

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'خطایی رخ داد.'); return }
      setSent(true)
    } catch { setError('خطا در ارسال. اتصال اینترنت را بررسی کنید.') }
    finally { setLoading(false) }
  }

  if (sent) return (
    <div className="min-h-screen bg-[#0F0E0D] flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 border border-[#C9A84C]/40 flex items-center justify-center mx-auto mb-8">
          <span className="text-[#C9A84C] text-2xl">✓</span>
        </div>
        <h2 className="text-white text-2xl font-light mb-4">پیام شما دریافت شد</h2>
        <p className="text-white/40 text-sm leading-loose mb-8">
          ظرف ۲۴ ساعت با شماره {form.phone} پاسخ می‌دهیم.
        </p>
        <Link href="/" className="btn-gold">بازگشت به صفحه اصلی</Link>
      </div>
    </div>
  )

  return (
    <>
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">melifa · تماس</span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem,8vw,5rem)', fontWeight: 200 }}>
          تماس با ما
        </h1>
        <p className="text-white/40 text-sm max-w-md mx-auto leading-loose">
          در هر مرحله از خرید و مراقبت از پوستتان در کنار شما هستیم
        </p>
      </section>

      <section className="bg-[#FAF7F2] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16">

          {/* Contact info */}
          <div>
            <h2 className="text-xl font-light text-[#0F0E0D] mb-8">ارتباط سریع</h2>
            <div className="space-y-6">
              {[
                { icon: '📱', title: 'واتساپ', val: '@melifa.cosmetics', desc: 'پاسخ در کمتر از ۲ ساعت', href: 'https://wa.me/989123456789' },
                { icon: '✈️', title: 'تلگرام', val: '@melifa_official', desc: 'ارسال تصویر و فایل', href: 'https://t.me/melifa_official' },
                { icon: '📷', title: 'اینستاگرام', val: '@melifa.cosmetics', desc: 'محصولات و سبک زندگی', href: '#' },
                { icon: '🕐', title: 'ساعات پاسخگویی', val: '۹ صبح تا ۱۰ شب', desc: 'هفت روز هفته', href: undefined },
              ].map(ch => (
                <div key={ch.title} className="flex gap-4 items-start">
                  <div className="w-10 h-10 border border-[#C9A84C]/20 flex items-center justify-center text-lg flex-shrink-0">
                    {ch.icon}
                  </div>
                  <div>
                    <p className="text-[#0F0E0D] text-sm font-medium">{ch.title}</p>
                    {ch.href ? (
                      <a href={ch.href} className="text-[#C9A84C] text-xs hover:underline" target="_blank" rel="noopener noreferrer">{ch.val}</a>
                    ) : (
                      <p className="text-[#C9A84C] text-xs">{ch.val}</p>
                    )}
                    <p className="text-[#0F0E0D]/40 text-xs">{ch.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 bg-[#0F0E0D]">
              <p className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase mb-3">مشاوره تخصصی پوست</p>
              <p className="text-white/60 text-xs leading-loose mb-4">
                برای مشاوره پوست و انتخاب محصول، فرم مشاوره رایگان ما را پر کنید
              </p>
              <Link href="/consultation" className="btn-gold inline-block text-center">
                مشاوره رایگان
              </Link>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-xl font-light text-[#0F0E0D] mb-8">ارسال پیام</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">نام *</label>
                  <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="سارا کریمی"
                    className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">تلفن *</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required placeholder="۰۹۱۲..." dir="ltr"
                    className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">ایمیل <span className="normal-case">(اختیاری)</span></label>
                <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="email@example.com" dir="ltr"
                  className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">موضوع *</label>
                <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required
                  className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] focus:outline-none focus:border-[#C9A84C] transition-colors">
                  <option value="">انتخاب موضوع...</option>
                  {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">پیام *</label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} placeholder="پیام خود را بنویسید..."
                  className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors resize-none" />
              </div>
              {error && <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3">{error}</div>}
              <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-60">
                {loading ? 'در حال ارسال...' : 'ارسال پیام'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
