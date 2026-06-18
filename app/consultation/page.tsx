'use client'

import { useState } from 'react'
import Link from 'next/link'

const SKIN_TYPES = [
  { id: 'dry',       label: 'پوست خشک',   icon: '🏜️' },
  { id: 'oily',      label: 'پوست چرب',   icon: '✨' },
  { id: 'combo',     label: 'پوست مختلط', icon: '⚖️' },
  { id: 'sensitive', label: 'پوست حساس',  icon: '🌸' },
  { id: 'normal',    label: 'پوست نرمال', icon: '💎' },
]

const SKIN_CONCERNS = [
  'چین و چروک', 'لک و تیرگی', 'آکنه و جوش',
  'پف و سیاهی چشم', 'خشکی پوست', 'افتادگی پوست',
  'منافذ باز', 'بی‌رنگی', 'حساسیت پوستی',
]

const BEAUTY_GOALS = [
  'پوست شفاف و درخشان', 'جوانسازی و ضد پیری',
  'آرایش ماندگار', 'مراقبت طبیعی', 'درمان مشکلات پوستی',
  'روتین سریع روزانه',
]

const BUDGETS = [
  'تا ۵۰۰ هزار تومان',
  '۵۰۰ هزار تا ۱ میلیون',
  '۱ تا ۳ میلیون',
  'بالای ۳ میلیون',
]

const CONTACT_METHODS = [
  { id: 'PHONE',    label: 'تلفن',    icon: '📞' },
  { id: 'WHATSAPP', label: 'واتساپ', icon: '💬' },
  { id: 'TELEGRAM', label: 'تلگرام', icon: '✈️' },
]

type Step = 1 | 2 | 3 | 4

interface FormState {
  name: string; phone: string; whatsapp: string; telegram: string
  preferredContact: string; skinType: string
  skinConcerns: string[]; beautyGoals: string[]; budget: string; message: string
}

const INITIAL: FormState = {
  name: '', phone: '', whatsapp: '', telegram: '',
  preferredContact: 'PHONE', skinType: '',
  skinConcerns: [], beautyGoals: [], budget: '', message: '',
}

export default function ConsultationPage() {
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<FormState>(INITIAL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggle = (field: 'skinConcerns' | 'beautyGoals', value: string) =>
    setForm(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v: string) => v !== value)
        : [...prev[field], value],
    }))

  const handleSubmit = async () => {
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'consultation-page' }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'خطایی رخ داد.'); return }
      setSubmitted(true)
    } catch { setError('خطا در ارسال. اتصال اینترنت را بررسی کنید.') }
    finally { setLoading(false) }
  }

  if (submitted) return (
    <div className="min-h-screen bg-[#0F0E0D] flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-lg">
        <div className="w-20 h-20 border border-[#C9A84C]/40 flex items-center justify-center mx-auto mb-8">
          <span className="text-[#C9A84C] text-3xl serif">◈</span>
        </div>
        <h2 className="text-white mb-4" style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 200 }}>
          درخواست شما ثبت شد
        </h2>
        <div className="w-12 h-px bg-[#C9A84C]/40 mx-auto my-6" />
        <p className="text-white/50 text-sm leading-loose mb-3">
          کارشناسان melifa ظرف ۲۴ ساعت از طریق{' '}
          <span className="text-[#C9A84C]">
            {form.preferredContact === 'WHATSAPP' ? 'واتساپ' :
             form.preferredContact === 'TELEGRAM' ? 'تلگرام' : 'تلفن'}
          </span>{' '}
          با شما در تماس خواهند بود.
        </p>
        <p className="text-white/30 text-xs mb-10">شماره: {form.phone}</p>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/collections" className="btn-outline-gold text-center">مشاهده محصولات</Link>
          <Link href="/" className="btn-gold text-center">صفحه اصلی</Link>
        </div>
      </div>
    </div>
  )

  const stepLabels = ['اطلاعات تماس', 'پوست شما', 'اهداف زیبایی', 'تأیید']

  const inputCls = 'w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors'
  const labelCls = 'block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2'
  const tagBtn = (active: boolean) => `py-3 px-3 text-xs border transition-all duration-200 text-right ${active ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/60 hover:border-[#C9A84C]/40'}`

  return (
    <>
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">melifa · مشاوره رایگان</span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem,8vw,5rem)', fontWeight: 200 }}>
          مشاوره پوست رایگان
        </h1>
        <p className="text-white/40 text-sm max-w-md mx-auto leading-loose">
          روتین شخصی‌سازی‌شده برای نوع پوست شما، طراحی‌شده توسط متخصصان melifa
        </p>
      </section>

      {/* Step indicator */}
      <div className="bg-white border-b border-[#C9A84C]/10 sticky top-16 md:top-20 z-40">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center gap-3 overflow-x-auto">
          {stepLabels.map((label, i) => {
            const n = i + 1
            return (
              <div key={n} className="flex items-center gap-2 flex-shrink-0">
                <div className={`w-7 h-7 flex items-center justify-center text-[11px] border transition-all ${n < step ? 'bg-[#C9A84C] border-[#C9A84C] text-white' : n === step ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/20'}`}>
                  {n < step ? '✓' : n}
                </div>
                <span className={`text-[10px] hidden sm:block ${n === step ? 'text-[#C9A84C]' : 'text-[#0F0E0D]/30'}`}>{label}</span>
                {i < 3 && <div className={`w-8 h-px mr-1 ${n < step ? 'bg-[#C9A84C]' : 'bg-[#0F0E0D]/10'}`} />}
              </div>
            )
          })}
        </div>
      </div>

      <section className="bg-[#FAF7F2] py-16 md:py-24 min-h-[60vh]">
        <div className="max-w-2xl mx-auto px-6">

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">اطلاعات تماس</h2>
                <p className="text-[#0F0E0D]/40 text-xs">تا کارشناسان ما بتوانند با شما در تماس باشند</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>نام و نام خانوادگی *</label>
                  <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="مثال: سارا کریمی" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>شماره تماس *</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className={inputCls} dir="ltr" />
                </div>
              </div>
              <div>
                <label className={`${labelCls} mb-4`}>روش ارتباط ترجیحی</label>
                <div className="grid grid-cols-3 gap-3">
                  {CONTACT_METHODS.map(m => (
                    <button key={m.id} type="button" onClick={() => setForm(p => ({ ...p, preferredContact: m.id }))}
                      className={`py-4 flex flex-col items-center gap-2 border text-xs transition-all ${form.preferredContact === m.id ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/50 hover:border-[#C9A84C]/40'}`}>
                      <span className="text-xl">{m.icon}</span>{m.label}
                    </button>
                  ))}
                </div>
              </div>
              {form.preferredContact === 'WHATSAPP' && (
                <div>
                  <label className={labelCls}>شماره واتساپ <span className="normal-case text-[#0F0E0D]/30">(اگر با تلفن فرق دارد)</span></label>
                  <input type="tel" value={form.whatsapp} onChange={e => setForm(p => ({ ...p, whatsapp: e.target.value }))} placeholder="۰۹۱۲..." className={inputCls} dir="ltr" />
                </div>
              )}
              {form.preferredContact === 'TELEGRAM' && (
                <div>
                  <label className={labelCls}>آی‌دی تلگرام</label>
                  <input type="text" value={form.telegram} onChange={e => setForm(p => ({ ...p, telegram: e.target.value }))} placeholder="@username" className={inputCls} dir="ltr" />
                </div>
              )}
              <button type="button" onClick={() => setStep(2)} disabled={!form.name || !form.phone} className="btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed">
                مرحله بعد ←
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">پروفایل پوستی</h2>
                <p className="text-[#0F0E0D]/40 text-xs">نوع پوست و نگرانی‌هایتان را مشخص کنید</p>
              </div>
              <div>
                <label className={`${labelCls} mb-4`}>نوع پوست شما *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SKIN_TYPES.map(t => (
                    <button key={t.id} type="button" onClick={() => setForm(p => ({ ...p, skinType: t.label }))}
                      className={`py-4 flex flex-col items-center gap-2 border text-xs transition-all ${form.skinType === t.label ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/60 hover:border-[#C9A84C]/40'}`}>
                      <span className="text-2xl">{t.icon}</span>{t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className={`${labelCls} mb-1`}>نگرانی‌های پوستی * <span className="normal-case text-[#0F0E0D]/30">(چند گزینه)</span></label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                  {SKIN_CONCERNS.map(c => (
                    <button key={c} type="button" onClick={() => toggle('skinConcerns', c)} className={tagBtn(form.skinConcerns.includes(c))}>
                      {form.skinConcerns.includes(c) && <span className="ml-1 text-[#C9A84C]">✓ </span>}{c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-outline-gold flex-1">→ قبل</button>
                <button type="button" onClick={() => setStep(3)} disabled={!form.skinType || form.skinConcerns.length === 0} className="btn-gold flex-1 disabled:opacity-40 disabled:cursor-not-allowed">
                  مرحله بعد ←
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">اهداف زیبایی</h2>
                <p className="text-[#0F0E0D]/40 text-xs">چه چیزی برایتان مهم‌تر است؟</p>
              </div>
              <div>
                <label className={`${labelCls} mb-4`}>هدف زیبایی <span className="normal-case text-[#0F0E0D]/30">(اختیاری)</span></label>
                <div className="grid grid-cols-2 gap-3">
                  {BEAUTY_GOALS.map(g => (
                    <button key={g} type="button" onClick={() => toggle('beautyGoals', g)} className={tagBtn(form.beautyGoals.includes(g))}>
                      {form.beautyGoals.includes(g) && <span className="ml-1 text-[#C9A84C]">✓ </span>}{g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className={`${labelCls} mb-4`}>بودجه ماهانه</label>
                <div className="space-y-2">
                  {BUDGETS.map(b => (
                    <button key={b} type="button" onClick={() => setForm(p => ({ ...p, budget: b }))}
                      className={`w-full text-right py-3 px-4 text-sm border transition-all ${form.budget === b ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/60 hover:border-[#C9A84C]/40'}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className={labelCls}>توضیحات <span className="normal-case text-[#0F0E0D]/30">(اختیاری)</span></label>
                <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} rows={3} placeholder="هر نکته‌ای که کارشناس باید بداند..." className={`${inputCls} resize-none`} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn-outline-gold flex-1">→ قبل</button>
                <button type="button" onClick={() => setStep(4)} className="btn-gold flex-1">مرور و تأیید ←</button>
              </div>
            </div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">مرور اطلاعات</h2>
                <p className="text-[#0F0E0D]/40 text-xs">قبل از ارسال، اطلاعات را بررسی کنید</p>
              </div>
              <div className="bg-white border border-[#C9A84C]/15 divide-y divide-[#C9A84C]/10">
                {[
                  { label: 'نام', value: form.name },
                  { label: 'تلفن', value: form.phone, ltr: true },
                  { label: 'روش ارتباط', value: CONTACT_METHODS.find(m => m.id === form.preferredContact)?.label ?? '' },
                  { label: 'نوع پوست', value: form.skinType },
                  { label: 'نگرانی‌ها', value: form.skinConcerns.join('، ') },
                  { label: 'اهداف', value: form.beautyGoals.join('، ') || '—' },
                  { label: 'بودجه', value: form.budget || '—' },
                ].map(row => (
                  <div key={row.label} className="flex items-start gap-4 px-5 py-3">
                    <span className="text-[#C9A84C] text-[10px] tracking-wide w-24 flex-shrink-0 pt-0.5">{row.label}</span>
                    <span className="text-[#0F0E0D]/70 text-sm" dir={row.ltr ? 'ltr' : undefined}>{row.value}</span>
                  </div>
                ))}
              </div>
              {error && <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3">{error}</div>}
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(3)} className="btn-outline-gold flex-1">→ ویرایش</button>
                <button type="button" onClick={handleSubmit} disabled={loading} className="btn-gold flex-1 disabled:opacity-60">
                  {loading ? 'در حال ارسال...' : 'ارسال اطلاعات پوست ✓'}
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      <section className="bg-[#0F0E0D] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white text-center mb-14" style={{ fontSize: 'clamp(1.3rem,3vw,2rem)', fontWeight: 200 }}>چرا مشاوره melifa؟</h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {[
              { icon: '◈', title: 'کاملاً رایگان', desc: 'بدون هیچ هزینه‌ای، تخصصی‌ترین مشاوره پوست را دریافت کنید' },
              { icon: '◇', title: 'شخصی‌سازی‌شده', desc: 'روتین طراحی‌شده فقط برای نوع پوست و نگرانی‌های خاص شما' },
              { icon: '◉', title: 'متخصص واقعی', desc: 'کارشناسان دارای مدرک پوست و زیبایی، نه ربات چت' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-4">
                <span className="text-[#C9A84C] text-2xl serif">{item.icon}</span>
                <div className="w-6 h-px bg-[#C9A84C]/30" />
                <h3 className="text-white text-sm">{item.title}</h3>
                <p className="text-white/30 text-xs leading-loose max-w-[180px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
