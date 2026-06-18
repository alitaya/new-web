export const dynamic = 'force-dynamic'

export default function AdminSEOPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-white mb-6">SEO</h1>

      <div className="grid gap-4">
        <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-6">
          <h2 className="text-white font-medium mb-2">Sitemap</h2>
          <p className="text-gray-400 text-sm mb-3">فایل sitemap به صورت خودکار توسط Next.js تولید می‌شود.</p>
          <a
            href="/sitemap.xml"
            target="_blank"
            className="text-[#C9A96E] text-sm hover:underline"
          >
            مشاهده sitemap.xml ↗
          </a>
        </div>

        <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-6">
          <h2 className="text-white font-medium mb-2">Robots.txt</h2>
          <a
            href="/robots.txt"
            target="_blank"
            className="text-[#C9A96E] text-sm hover:underline"
          >
            مشاهده robots.txt ↗
          </a>
        </div>

        <div className="bg-[#111] border border-[#1f1f1f] rounded-xl p-6">
          <h2 className="text-white font-medium mb-3">متا تگ‌های پیش‌فرض</h2>
          <div className="space-y-2 text-sm">
            <div className="flex gap-2">
              <span className="text-gray-500 w-28 flex-shrink-0">Title:</span>
              <span className="text-gray-300">ملیفا | تجربه زیبایی لوکس</span>
            </div>
            <div className="flex gap-2">
              <span className="text-gray-500 w-28 flex-shrink-0">Description:</span>
              <span className="text-gray-300">محصولات آرایشی و بهداشتی لوکس با کیفیت برتر</span>
            </div>
          </div>
          <p className="text-gray-600 text-xs mt-3">متا تگ‌ها از طریق ویرایش کد در app/layout.tsx قابل تغییر هستند.</p>
        </div>
      </div>
    </div>
  )
}
