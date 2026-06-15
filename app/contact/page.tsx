'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-green-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.1),transparent)]" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">تماس با ما</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            همیشه اینجاییم. هر سوال، هر پیشنهاد، هر رویا — با ما در میان بگذار.
          </p>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-8">پیام بفرست</h2>

              {submitted ? (
                <div className="bg-[#f8fdf5] border border-pistachio/30 rounded-3xl p-10 text-center">
                  <div className="text-5xl mb-4">💌</div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">پیام شما دریافت شد!</h3>
                  <p className="text-gray-600 leading-relaxed">
                    در اسرع وقت با شما تماس می‌گیریم. ممنون از اعتماد شما.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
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
                      placeholder="نام شما"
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
                      className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors"
                      placeholder="۰۹۱۲..."
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">پیام *</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full border-2 border-gray-200 focus:border-pistachio rounded-xl px-4 py-3 outline-none transition-colors text-right resize-none"
                      placeholder="پیام یا سوال خود را بنویسید..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-pistachio hover:bg-pistachio-dark text-white font-black text-lg py-4 rounded-2xl transition-all duration-300 hover:shadow-xl"
                  >
                    ارسال پیام ✓
                  </button>
                </form>
              )}
            </div>

            {/* Contact methods */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-gray-900 mb-8">راه‌های ارتباطی</h2>

              {/* Instagram card */}
              {/* TODO: Replace #instagram with real Instagram URL */}
              <a
                href="#instagram"
                className="group flex items-center gap-5 p-6 rounded-2xl border-2 border-gray-100 hover:border-pink-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 card-hover"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-lg">اینستاگرام</h3>
                  <p className="text-gray-500 text-sm">آدرس اینستاگرام: placeholder</p>
                  <p className="text-pink-600 text-sm font-medium mt-1">ارسال پیام مستقیم ←</p>
                </div>
              </a>

              {/* Telegram card */}
              {/* TODO: Replace #telegram with real Telegram URL */}
              <a
                href="#telegram"
                className="group flex items-center gap-5 p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 card-hover"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-lg">تلگرام</h3>
                  <p className="text-gray-500 text-sm">تلگرام: placeholder</p>
                  <p className="text-blue-500 text-sm font-medium mt-1">ارسال پیام مستقیم ←</p>
                </div>
              </a>

              {/* Phone callback */}
              <div className="flex items-center gap-5 p-6 rounded-2xl border-2 border-gray-100 bg-[#f8fdf5]">
                <div className="w-14 h-14 rounded-2xl bg-pistachio/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📞</span>
                </div>
                <div>
                  <h3 className="font-black text-gray-900 text-lg">درخواست تماس</h3>
                  <p className="text-gray-500 text-sm">شماره خود را از طریق فرم ارسال کنید</p>
                  <p className="text-pistachio text-sm font-medium mt-1">
                    کارشناسان ما با شما تماس می‌گیرند
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-black text-gray-900 mb-3">ساعت پاسخگویی</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>شنبه تا پنجشنبه</span>
                    <span className="text-pistachio font-bold">۹ صبح تا ۱۰ شب</span>
                  </div>
                  <div className="flex justify-between">
                    <span>جمعه</span>
                    <span className="text-pistachio font-bold">۱۱ صبح تا ۸ شب</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
