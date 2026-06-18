'use client'

import { useEffect } from 'react'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-center px-4"
      style={{ fontFamily: 'Vazirmatn, sans-serif' }}
    >
      <div>
        <p className="text-red-500 text-sm tracking-widest uppercase mb-4">خطا</p>
        <h1 className="text-white text-2xl font-light mb-4">مشکلی پیش آمد</h1>
        <p className="text-gray-400 mb-8 text-sm">متأسفیم، خطایی رخ داده است. لطفاً دوباره تلاش کنید.</p>
        <button
          onClick={reset}
          className="inline-block border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-black px-6 py-2.5 text-sm tracking-wider transition-all duration-300"
        >
          تلاش مجدد
        </button>
      </div>
    </div>
  )
}
