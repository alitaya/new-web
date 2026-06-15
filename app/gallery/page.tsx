import Image from 'next/image'
import Link from 'next/link'
import SectionTitle from '@/components/SectionTitle'
import { products } from '@/data/products'

// TODO: Replace videoPlaceholders with real <video> tags when footage is ready
const videoPlaceholders = [
  'پوشیدن لباس مجلسی — ویدیوی مشتری',
  'نمایش جزئیات خرج‌کار — ماکرو',
  'لباس شب در نور طبیعی',
  'مراحل دوخت — پشت صحنه',
]

export default function GalleryPage() {
  // All 15 products have real images
  const galleryProducts = products

  return (
    <div className="min-h-screen pt-24 bg-gray-950">

      {/* Hero */}
      <div className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.08),transparent)]" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-pistachio" />
            <span className="text-pistachio text-sm tracking-widest">نمونه کارها</span>
            <div className="w-6 h-px bg-pistachio" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">گالری مشتریان</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            نمونه‌ای از لباس‌های دوخته‌شده در آتلیه melifa_collection برای مشتریان عزیز
          </p>
          <div className="mt-4 inline-block bg-pistachio/10 border border-pistachio/20 text-pistachio text-sm px-5 py-2 rounded-full">
            به‌زودی نمونه‌های بیشتر اضافه می‌شود.
          </div>
        </div>
      </div>

      {/* ── Photo gallery — luxury editorial grid ── */}
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="تصاویر" light centered />

          {/* Masonry-style grid using CSS columns */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryProducts.map((product, i) => (
              <div
                key={product.id}
                className={`group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${
                  // Make every 5th card taller for editorial variety
                  i % 5 === 0 ? 'aspect-[3/4]' : 'aspect-square'
                }`}
              >
                {/* TODO: Real photo from /public/images/ — update in data/products.ts */}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                  <div>
                    <span className="text-pistachio text-xs font-bold block mb-1">{product.category}</span>
                    <p className="text-white font-bold text-sm leading-tight">{product.name}</p>
                  </div>
                </div>

                {/* CTA badge on hover */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <Link
                    href="/custom-order"
                    className="bg-pistachio/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-pistachio transition-colors"
                  >
                    سفارش مشابه
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured spotlight — large editorial pair ── */}
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="نمونه‌های ویژه" light centered />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[products[0], products[6]].map((product) => (
              <div
                key={product.id}
                className="group relative h-96 md:h-[520px] rounded-3xl overflow-hidden shadow-2xl"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6">
                  <span className="text-pistachio text-xs font-bold tracking-wider block mb-2">{product.category}</span>
                  <h3 className="text-white text-2xl font-black mb-3">{product.name}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">{product.description}</p>
                  <Link
                    href="/custom-order"
                    className="inline-block bg-pistachio/20 hover:bg-pistachio border border-pistachio/50 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-300 backdrop-blur-sm"
                  >
                    درخواست مشابه این مدل
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Video placeholders ── */}
      <section className="px-4 md:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="ویدیوها" light centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoPlaceholders.map((title, i) => (
              <div
                key={i}
                className="group relative h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 cursor-pointer hover:border-pistachio/40 transition-all duration-300"
              >
                {/* TODO: Replace this div with <video> tag when real footage is available */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-white/10 group-hover:bg-pistachio/20 border border-white/20 group-hover:border-pistachio/60 flex items-center justify-center transition-all duration-300">
                    <svg className="w-6 h-6 text-white mr-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-gray-400 text-xs text-center px-4 leading-relaxed">{title}</p>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/50 text-pistachio text-xs px-2 py-1 rounded">
                  به‌زودی
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 md:px-8 pb-20 text-center">
        <p className="text-gray-400 mb-6 text-lg">می‌خواهید لباس رویایی‌تان را سفارش دهید؟</p>
        <Link
          href="/custom-order"
          className="inline-block bg-pistachio hover:bg-pistachio-dark text-white font-bold px-10 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(143,186,106,0.4)] hover:scale-105 text-lg"
        >
          شروع سفارش اختصاصی
        </Link>
      </section>
    </div>
  )
}
