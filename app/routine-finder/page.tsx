'use client'

import { useState } from 'react'
import Link from 'next/link'

const STEPS = [
  { n: 1, label: 'نوع پوست' },
  { n: 2, label: 'دغدغه پوستی' },
  { n: 3, label: 'هدف زیبایی' },
  { n: 4, label: 'روش ارتباط' },
]

const SKIN_TYPES = [
  { label: 'پوست خشک',   desc: 'احساس کشیدگی، پوسته‌پوسته', icon: '🏜️', recommendations: ['مرطوب‌کننده ۲۴ ساعته', 'سرم الیکسیر رز', 'ماسک شبانه ترمیمی'] },
  { label: 'پوست چرب',   desc: 'براقیت، منافذ باز', icon: '✨',          recommendations: ['تونر آب‌رسان بلوری', 'اسکراب آنزیمی', 'فوندیشن لومییر'] },
  { label: 'پوست مختلط', desc: 'چرب در ناحیه T، خشک در گونه‌ها', icon: '⚖️', recommendations: ['پاک‌کننده فومی', 'مرطوب‌کننده ۲۴ ساعته', 'کرم ضدآفتاب SPF50'] },
  { label: 'پوست حساس',  desc: 'قرمزی، واکنش‌پذیری', icon: '🌸',        recommendations: ['پاک‌کننده فومی', 'تونر آب‌رسان بلوری', 'کرم ضدآفتاب SPF50'] },
  { label: 'پوست نرمال', desc: 'متعادل و بدون مشکل خاص', icon: '💎',    recommendations: ['سرم ویتامین C', 'مرطوب‌کننده ۲۴ ساعته', 'پرایمر آرایشی'] },
]

const CONCERNS = [
  { label: 'چین و چروک',     icon: '🔬', cat: 'skincare' },
  { label: 'لک و تیرگی',     icon: '🌟', cat: 'skincare' },
  { label: 'آکنه و جوش',     icon: '💊', cat: 'skincare' },
  { label: 'خشکی پوست',      icon: '💧', cat: 'skincare' },
  { label: 'پف زیر چشم',     icon: '👁️', cat: 'skincare' },
  { label: 'منافذ باز',       icon: '🔍', cat: 'skincare' },
  { label: 'آرایش ماندگار',   icon: '💄', cat: 'makeup'   },
  { label: 'پوشش یکنواخت',   icon: '🎭', cat: 'makeup'   },
]

const GOALS = [
  { label: 'پوست درخشان و شفاف',  icon: '✨' },
  { label: 'جوانسازی و ضد پیری',  icon: '⏳' },
  { label: 'آرایش حرفه‌ای',        icon: '💄' },
  { label: 'مراقبت طبیعی',         icon: '🌿' },
  { label: 'روتین سریع روزانه',    icon: '⚡' },
  { label: 'مناسبت‌های خاص',       icon: '🌹' },
]

const CONTACT_METHODS = [
  { id: 'PHONE',    label: 'تلفن',    icon: '📞', desc: 'تماس مستقیم با کارشناس' },
  { id: 'WHATSAPP', label: 'واتساپ', icon: '💬', desc: 'پیام و تصویر پوست' },
  { id: 'TELEGRAM', label: 'تلگرام', icon: '✈️', desc: 'چت و ارسال فایل' },
]

interface State {
  skinType: string; concerns: string[]; goals: string[]; contactMethod: string
  name: string; phone: string
}

export default function RoutineFinderPage() {
  const [step, setStep] = useState(1)
  const [state, setState] = useState<State>({ skinType: '', concerns: [], goals: [], contactMethod: 'PHONE', name: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const toggleArr = (field: 'concerns' | 'goals', val: string) =>
    setState(prev => ({
      ...prev,
      [field]: prev[field].includes(val)
        ? prev[field].filter((v: string) => v !== val)
        : [...prev[field], val],
    }))

  const submit = async () => {
    setLoading(true)
    try {
      await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: state.name || 'ناشناس',
          phone: state.phone,
          preferredContact: state.contactMethod,
          skinType: state.skinType,
          skinConcerns: state.concerns,
          beautyGoals: state.goals,
          source: 'routine-finder',
        }),
      })
      setDone(true)
    } catch { /* still show result */ setDone(true) }
    finally { setLoading(false) }
  }

  const selectedSkin = SKIN_TYPES.find(s => s.label === state.skinType)

  if (done) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-[#C9A84C] flex items-center justify-center mx-auto mb-6">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h2 className="text-3xl font-light text-[#0F0E0D] mb-3">روتین پیشنهادی شما</h2>
            <p className="text-[#0F0E0D]/40 text-sm">بر اساس پروفایل پوستی‌تان، این محصولات را پیشنهاد می‌دهیم</p>
          </div>

          {selectedSkin && (
            <div className="bg-white border border-[#C9A84C]/15 p-6 mb-6">
              <h3 className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase mb-4">محصولات پایه برای {state.skinType}</h3>
              <div className="space-y-3">
                {selectedSkin.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <span className="text-[#0F0E0D]/70 text-sm">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[#0F0E0D] p-6 text-center mb-6">
            <p className="text-white/60 text-sm mb-4">برای روتین کامل و شخصی‌سازی‌شده، با کارشناسان ما در تماس باشید</p>
            <p className="text-[#C9A84C] text-xs">کارشناسان ما در کمتر از ۲۴ ساعت با شما تماس می‌گیرند</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Link href="/collections" className="btn-outline-gold text-center">مشاهده همه محصولات</Link>
            <Link href="/consultation" className="btn-gold text-center">مشاوره کامل‌تر</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">melifa · روتین‌یاب</span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2rem,7vw,4rem)', fontWeight: 200 }}>
          روتین مراقبتی شما
        </h1>
        <p className="text-white/40 text-sm max-w-sm mx-auto leading-loose">
          در ۴ مرحله، روتین مراقبتی شخصی‌سازی‌شده خود را پیدا کنید
        </p>
      </section>

      {/* Progress bar */}
      <div className="bg-white border-b border-[#C9A84C]/10">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-2">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 flex items-center justify-center text-[11px] border flex-shrink-0 transition-all ${s.n < step ? 'bg-[#C9A84C] border-[#C9A84C] text-white' : s.n === step ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/20'}`}>
                  {s.n < step ? '✓' : s.n}
                </div>
                <span className={`text-[10px] hidden md:block ${s.n === step ? 'text-[#C9A84C]' : 'text-[#0F0E0D]/30'}`}>{s.label}</span>
                {i < 3 && <div className={`flex-1 h-px mx-2 ${s.n < step ? 'bg-[#C9A84C]' : 'bg-[#0F0E0D]/10'}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16">

        {/* Step 1 — Skin Type */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">نوع پوست شما چیست؟</h2>
              <p className="text-[#0F0E0D]/40 text-xs">هر کدام که بیشتر توضیح‌دهنده پوست شماست را انتخاب کنید</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {SKIN_TYPES.map(t => (
                <button key={t.label} type="button" onClick={() => setState(p => ({ ...p, skinType: t.label }))}
                  className={`flex items-center gap-4 p-4 border text-right transition-all ${state.skinType === t.label ? 'border-[#C9A84C] bg-[#FBF5E9]' : 'border-[#0F0E0D]/10 hover:border-[#C9A84C]/40 bg-white'}`}>
                  <span className="text-3xl flex-shrink-0">{t.icon}</span>
                  <div>
                    <p className={`text-sm font-medium ${state.skinType === t.label ? 'text-[#C9A84C]' : 'text-[#0F0E0D]'}`}>{t.label}</p>
                    <p className="text-[#0F0E0D]/40 text-xs mt-0.5">{t.desc}</p>
                  </div>
                  {state.skinType === t.label && <span className="mr-auto text-[#C9A84C]">✓</span>}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(2)} disabled={!state.skinType} className="btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed">
              مرحله بعد ←
            </button>
          </div>
        )}

        {/* Step 2 — Concerns */}
        {step === 2 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">دغدغه اصلی پوست شما</h2>
              <p className="text-[#0F0E0D]/40 text-xs">یک یا چند گزینه را انتخاب کنید</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CONCERNS.map(c => (
                <button key={c.label} type="button" onClick={() => toggleArr('concerns', c.label)}
                  className={`p-4 flex items-center gap-3 border text-right transition-all ${state.concerns.includes(c.label) ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/60 hover:border-[#C9A84C]/40 bg-white'}`}>
                  <span className="text-xl flex-shrink-0">{c.icon}</span>
                  <span className="text-xs">{c.label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-outline-gold flex-1">→ قبل</button>
              <button onClick={() => setStep(3)} disabled={state.concerns.length === 0} className="btn-gold flex-1 disabled:opacity-40 disabled:cursor-not-allowed">
                مرحله بعد ←
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Goals */}
        {step === 3 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">هدف زیبایی شما</h2>
              <p className="text-[#0F0E0D]/40 text-xs">به چه نتیجه‌ای می‌خواهید برسید؟</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map(g => (
                <button key={g.label} type="button" onClick={() => toggleArr('goals', g.label)}
                  className={`p-4 flex items-center gap-3 border text-right transition-all ${state.goals.includes(g.label) ? 'border-[#C9A84C] bg-[#FBF5E9] text-[#C9A84C]' : 'border-[#0F0E0D]/10 text-[#0F0E0D]/60 hover:border-[#C9A84C]/40 bg-white'}`}>
                  <span className="text-xl flex-shrink-0">{g.icon}</span>
                  <span className="text-xs">{g.label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="btn-outline-gold flex-1">→ قبل</button>
              <button onClick={() => setStep(4)} disabled={state.goals.length === 0} className="btn-gold flex-1 disabled:opacity-40 disabled:cursor-not-allowed">
                مرحله بعد ←
              </button>
            </div>
          </div>
        )}

        {/* Step 4 — Contact */}
        {step === 4 && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-light text-[#0F0E0D] mb-1">روش ارتباط</h2>
              <p className="text-[#0F0E0D]/40 text-xs">کارشناسان ما چگونه با شما در تماس باشند؟</p>
            </div>
            <div className="space-y-3">
              {CONTACT_METHODS.map(m => (
                <button key={m.id} type="button" onClick={() => setState(p => ({ ...p, contactMethod: m.id }))}
                  className={`w-full flex items-center gap-4 p-4 border text-right transition-all ${state.contactMethod === m.id ? 'border-[#C9A84C] bg-[#FBF5E9]' : 'border-[#0F0E0D]/10 bg-white hover:border-[#C9A84C]/40'}`}>
                  <span className="text-2xl flex-shrink-0">{m.icon}</span>
                  <div>
                    <p className={`text-sm font-medium ${state.contactMethod === m.id ? 'text-[#C9A84C]' : 'text-[#0F0E0D]'}`}>{m.label}</p>
                    <p className="text-[#0F0E0D]/40 text-xs">{m.desc}</p>
                  </div>
                  {state.contactMethod === m.id && <span className="mr-auto text-[#C9A84C]">✓</span>}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">نام <span className="normal-case">(اختیاری)</span></label>
                <input type="text" value={state.name} onChange={e => setState(p => ({ ...p, name: e.target.value }))} placeholder="مثال: سارا کریمی" className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.25em] uppercase text-[#0F0E0D]/50 mb-2">شماره تماس *</label>
                <input type="tel" value={state.phone} onChange={e => setState(p => ({ ...p, phone: e.target.value }))} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="w-full bg-white border border-[#C9A84C]/20 px-4 py-3 text-sm text-[#0F0E0D] placeholder-[#0F0E0D]/20 focus:outline-none focus:border-[#C9A84C] transition-colors" dir="ltr" />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(3)} className="btn-outline-gold flex-1">→ قبل</button>
              <button onClick={submit} disabled={loading || !state.phone} className="btn-gold flex-1 disabled:opacity-40 disabled:cursor-not-allowed">
                {loading ? 'در حال پردازش...' : 'دریافت روتین پیشنهادی ✓'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
