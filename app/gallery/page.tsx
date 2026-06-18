import Link from 'next/link'

const ITEMS = [
  { grad: 'from-rose-900 to-pink-900',    label: 'سرم الیکسیر رز',    cat: 'مراقبت پوست', slug: 'elixir-rose-serum',      span: 'row-span-2' },
  { grad: 'from-amber-800 to-yellow-900', label: 'فوندیشن لومییر',    cat: 'آرایش',        slug: 'lumiere-foundation',     span: '' },
  { grad: 'from-gray-900 to-zinc-900',    label: 'عطر عود نویر',       cat: 'عطر',          slug: 'oud-noir-parfum',        span: '' },
  { grad: 'from-red-900 to-rose-900',     label: 'رژلب مخملی',        cat: 'آرایش',        slug: 'velvet-lipstick',        span: 'row-span-2' },
  { grad: 'from-slate-900 to-blue-900',   label: 'کرم دور چشم خاویار', cat: 'مراقبت پوست', slug: 'caviar-eye-cream',       span: '' },
  { grad: 'from-amber-700 to-orange-800', label: 'روغن آرگان طلایی',  cat: 'مراقبت مو',   slug: 'golden-argan-oil',       span: '' },
  { grad: 'from-purple-900 to-indigo-900',label: 'بادی میست یاسمین',  cat: 'عطر',          slug: 'jasmine-body-mist',      span: 'row-span-2' },
  { grad: 'from-emerald-900 to-teal-900', label: 'تونر آب‌رسان',      cat: 'مراقبت پوست', slug: 'crystal-hydrating-toner',span: '' },
  { grad: 'from-pink-900 to-rose-800',    label: 'براشر رز گلد',      cat: 'آرایش',        slug: 'rose-gold-blush',        span: '' },
  { grad: 'from-stone-900 to-gray-800',   label: 'مشک سفید عربی',     cat: 'عطر',          slug: 'white-musk-arabic',      span: '' },
  { grad: 'from-violet-900 to-purple-800',label: 'ماسک شبانه',        cat: 'مراقبت پوست', slug: 'overnight-repair-mask',  span: '' },
  { grad: 'from-yellow-900 to-amber-800', label: 'هایلایتر طلایی',    cat: 'آرایش',        slug: 'golden-highlighter',     span: '' },
]

const REVIEWS = [
  { name: 'آناهیتا ز.', text: 'پوستم بعد از یه ماه استفاده از سرم، یه سطح درخشان جدید داشت.', product: 'سرم الیکسیر رز', stars: 5 },
  { name: 'شیرین م.',  text: 'عطر عود نویر روح داره. ماندگاری‌اش تا شب بود.', product: 'عطر عود نویر', stars: 5 },
  { name: 'پریسا ن.',  text: 'کرم دور چشم فوق‌العاده‌ست. پف صبحگاهی‌ام خیلی کم شد.', product: 'کرم دور چشم', stars: 5 },
  { name: 'لیلا ک.',   text: 'بسته‌بندی‌اش خیلی شیک بود و خواهرم عاشقش شد.', product: 'روغن آرگان', stars: 5 },
  { name: 'سمیرا ت.',  text: 'رژلب مخملی رو ۸ ساعته زدم. نه خشک شد نه پاک شد.', product: 'رژلب مخملی', stars: 5 },
  { name: 'نازنین ر.', text: 'بعد از ۲ هفته موهام لخت و براق شدن.', product: 'روغن آرگان طلایی', stars: 5 },
]

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F0E0D] pt-36 pb-20 text-center px-6">
        <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-6">melifa · گالری</span>
        <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem,8vw,5rem)', fontWeight: 200 }}>
          گالری محصولات
        </h1>
        <p className="text-white/40 text-sm max-w-md mx-auto leading-loose">
          تجربه زیبایی لوکس در هر قاب
        </p>
      </section>

      {/* Masonry grid */}
      <section className="bg-[#FAF7F2] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {ITEMS.map((item, i) => (
              <Link key={i} href={`/collections/${item.slug}`}
                className={`group block break-inside-avoid mb-4 relative overflow-hidden ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'} bg-gradient-to-br ${item.grad}`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <span className="text-white serif font-light" style={{ fontSize: '6rem' }}>M</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-400" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-4 px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[#C9A84C] text-[8px] tracking-[0.3em] uppercase mb-1">{item.cat}</span>
                  <span className="text-white text-xs text-center leading-snug">{item.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After placeholder */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-4">نتایج واقعی</p>
          <h2 className="text-2xl font-light text-[#0F0E0D] mb-4">قبل و بعد از استفاده</h2>
          <p className="text-[#0F0E0D]/40 text-sm mb-10">نتایج مشتریان ما بعد از یک ماه استفاده منظم</p>
          <div className="grid md:grid-cols-3 gap-6">
            {['مراقبت پوست', 'آرایش', 'مراقبت مو'].map((cat, i) => (
              <div key={i} className="border border-[#C9A84C]/15">
                <div className="flex">
                  <div className="flex-1 aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <span className="text-gray-400 text-xs">قبل</span>
                  </div>
                  <div className="w-px bg-[#C9A84C]/20" />
                  <div className="flex-1 aspect-square bg-gradient-to-br from-[#C9A84C]/20 to-[#C9A84C]/40 flex items-center justify-center">
                    <span className="text-[#8B6914] text-xs">بعد</span>
                  </div>
                </div>
                <div className="p-3 text-center">
                  <p className="text-[#0F0E0D] text-xs font-medium">{cat}</p>
                  <p className="text-[#0F0E0D]/40 text-[10px]">۳۰ روز استفاده</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-[#FAF7F2] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase mb-8 text-center">نظرات مشتریان</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-white p-6 border border-[#C9A84C]/10">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(r.stars)].map((_, j) => (
                    <span key={j} className="text-[#C9A84C] text-xs">★</span>
                  ))}
                </div>
                <p className="text-[#0F0E0D]/70 text-sm leading-loose mb-4">«{r.text}»</p>
                <div className="flex items-center gap-3 pt-3 border-t border-[#C9A84C]/10">
                  <div className="w-7 h-7 bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] text-xs flex-shrink-0">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="text-[#0F0E0D] text-xs font-medium">{r.name}</p>
                    <p className="text-[#0F0E0D]/30 text-[10px]">{r.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F0E0D] py-20 text-center px-6">
        <p className="text-[#C9A84C] text-[9px] tracking-[0.5em] uppercase mb-6">مشاوره رایگان</p>
        <h2 className="text-white mb-4" style={{ fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 200 }}>
          روتین مناسب خود را پیدا کنید
        </h2>
        <p className="text-white/40 text-sm max-w-md mx-auto mb-8 leading-loose">
          کارشناسان melifa بر اساس نوع پوست شما محصولات مناسب را انتخاب می‌کنند
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/consultation" className="btn-gold">مشاوره رایگان پوست</Link>
          <Link href="/routine-finder" className="btn-outline-gold">روتین‌یاب هوشمند</Link>
        </div>
      </section>
    </>
  )
}
