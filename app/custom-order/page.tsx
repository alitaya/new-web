'use client'

import { useState } from 'react'

const steps = [
  { icon: '📸', title: 'ارسال عکس مدل', desc: 'عکس لباس دلخواه را برای ما ارسال کنید' },
  { icon: '💬', title: 'مشاوره رایگان', desc: 'با کارشناس ما در مورد جزئیات صحبت کنید' },
  { icon: '✂️', title: 'دوخت اختصاصی', desc: 'لباس دقیقاً با اندازه شما دوخته می‌شود' },
  { icon: '🎁', title: 'تحویل لباس', desc: 'تحویل حضوری یا ارسال به سراسر ایران' },
]

export default function CustomOrderPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    dressType: '',
    description: '',
    color: '',
    embellishment: '',
    imageLink: '',
    contactMethod: 'phone',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-green-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.12),transparent)]" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-pistachio" />
            <span className="text-pistachio text-sm tracking-widest">آتلیه melifa</span>
            <div className="w-6 h-px bg-pistachio" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">سفارش اختصاصی</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed">
            لباس رویاییت را توصیف کن. ما آن را برای پیکر و شخصیت منحصربه‌فرد تو می‌دوزیم.
          </p>
        </div>
      </div>

      {/* Steps */}
      <section className="section-padding bg-[#f8fdf5]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-3">{step.icon}</div>
                <h3 className="font-black text-gray-900 mb-1">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-white">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="text-center py-16 bg-[#f8fdf5] rounded-3xl border border-pistachio/30">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">
                سفارش شما ثبت شد!
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                ممنون از اعتماد شما. کارشناسان ما در اسرع وقت با شما تماس می‌گیرند.
              </p>
              <p className="text-pistachio font-bold text-lg">
                melifa_collection — لباسی که فقط برای توست
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 mb-8 text-center">
                فرم ثبت سفارش اختصاصی
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right"
                    placeholder="مثال: فاطمه احمدی"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    شماره تماس *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right"
                    placeholder="۰۹۱۲..."
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">شهر</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right"
                    placeholder="شهر شما"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">نوع لباس *</label>
                  <select
                    name="dressType"
                    required
                    value={form.dressType}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right bg-white"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="مجلسی">لباس مجلسی</option>
                    <option value="شب">لباس شب</option>
                    <option value="فانتزی">لباس فانتزی</option>
                    <option value="عروس">لباس عروس</option>
                    <option value="روزمره">لباس روزمره</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  توضیح مدل دلخواه *
                </label>
                <textarea
                  name="description"
                  required
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right resize-none"
                  placeholder="لباست رو توصیف کن: طول، برش، نوع یقه، آستین و هر جزئیاتی که در ذهن داری..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">رنگ موردنظر</label>
                  <input
                    type="text"
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right"
                    placeholder="مثال: سبز زمردی، مشکی، کرم..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    لینک عکس مدل
                  </label>
                  <input
                    type="url"
                    name="imageLink"
                    value={form.imageLink}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors"
                    placeholder="https://..."
                    dir="ltr"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    * قابلیت آپلود مستقیم عکس به‌زودی اضافه می‌شود
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  خرج‌کار موردنظر
                </label>
                <textarea
                  name="embellishment"
                  value={form.embellishment}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right resize-none"
                  placeholder="مثال: گل‌دوزی روی یقه، سنگ‌دوزی، بدون خرج‌کار، توری روی آستین..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  روش ارتباط ترجیحی
                </label>
                <div className="flex flex-wrap gap-4">
                  {[
                    { value: 'phone', label: 'تماس تلفنی' },
                    { value: 'instagram', label: 'اینستاگرام' },
                    { value: 'telegram', label: 'تلگرام' },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contactMethod"
                        value={opt.value}
                        checked={form.contactMethod === opt.value}
                        onChange={handleChange}
                        className="accent-pistachio w-4 h-4"
                      />
                      <span className="text-gray-700 font-medium">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-pistachio hover:bg-pistachio-dark text-white font-black text-lg py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:scale-[1.01]"
              >
                ثبت سفارش اختصاصی ✓
              </button>
            </form>
          )}

          {/* Social CTAs */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* TODO: Replace #instagram with real Instagram URL */}
            <a
              href="#instagram"
              className="flex items-center justify-center gap-3 bg-gradient-to-br from-purple-600 to-pink-500 text-white font-bold py-4 rounded-2xl hover:scale-[1.02] transition-transform"
            >
              📸 ارسال مستقیم در اینستاگرام
            </a>
            {/* TODO: Replace #telegram with real Telegram URL */}
            <a
              href="#telegram"
              className="flex items-center justify-center gap-3 bg-blue-500 text-white font-bold py-4 rounded-2xl hover:scale-[1.02] transition-transform"
            >
              ✈️ ارسال مستقیم در تلگرام
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
