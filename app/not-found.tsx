import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-center px-4"
      style={{ fontFamily: 'Vazirmatn, sans-serif' }}
    >
      <div>
        <p className="text-[#C9A96E] text-sm tracking-widest uppercase mb-4">404</p>
        <h1 className="text-white text-3xl font-light mb-4">صفحه‌ای یافت نشد</h1>
        <p className="text-gray-400 mb-8">صفحه‌ای که دنبالش می‌گشتید وجود ندارد یا منتقل شده است.</p>
        <Link
          href="/"
          className="inline-block border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-black px-6 py-2.5 text-sm tracking-wider transition-all duration-300"
        >
          بازگشت به خانه
        </Link>
      </div>
    </div>
  )
}
