import Image from 'next/image'
import Link from 'next/link'

// TODO: swap to whichever dress photo you want as the cinematic opener
const HERO_IMAGE = '/images/IMG_7348.jpg'

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">

      {/* ── Ken Burns image ── */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-[-5%] kenburns">
          <Image
            src={HERO_IMAGE}
            alt="melifa_collection"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* ── Overlays ── */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

      {/* ── Content — screen-centered ── */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">

        {/* Eyebrow */}
        <div
          className="flex items-center gap-3 mb-8 opacity-0 animate-[fadeInUp_0.8s_0.3s_ease_forwards]"
        >
          <div className="w-6 h-px bg-pistachio" />
          <span className="text-pistachio text-[10px] tracking-[0.55em] uppercase serif">
            Atelier · ۱۴۰۳
          </span>
          <div className="w-6 h-px bg-pistachio" />
        </div>

        {/* DOMINANT headline — reel-scale type */}
        <h1
          className="text-white text-shadow-lg leading-[0.9] mb-10 opacity-0 animate-[fadeInUp_0.9s_0.5s_ease_forwards]"
          style={{
            fontSize: 'clamp(3.5rem, 13vw, 10rem)',
            fontWeight: 200,
            letterSpacing: '-0.02em',
          }}
        >
          لباسی که
          <br />
          <strong
            className="text-pistachio-light not-italic"
            style={{ fontWeight: 800 }}
          >
            فقط برای تو
          </strong>
          <br />
          طراحی می‌شود
        </h1>

        {/* One-line subtext — barely visible, curiosity trigger */}
        <p
          className="text-white/40 text-sm tracking-widest mb-12 opacity-0 animate-[fadeInUp_0.8s_0.8s_ease_forwards]"
          style={{ fontWeight: 300, letterSpacing: '0.12em' }}
        >
          شخصی‌دوزی · انتخاب رنگ · طراحی بر اساس عکس شما
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 opacity-0 animate-[fadeInUp_0.9s_1.0s_ease_forwards]"
        >
          <Link
            href="/custom-order"
            className="bg-pistachio text-white px-9 py-4 text-xs tracking-[0.3em] uppercase hover:bg-pistachio-dark transition-colors duration-300"
          >
            سفارش اختصاصی
          </Link>
          <Link
            href="/collections"
            className="border border-white/25 text-white/80 px-9 py-4 text-xs tracking-[0.3em] uppercase hover:border-white hover:text-white transition-all duration-300 backdrop-blur-sm"
          >
            کالکشن‌ها
          </Link>
        </div>
      </div>

      {/* ── Scroll pulse ── */}
      <div className="absolute bottom-8 inset-x-0 flex flex-col items-center gap-2 opacity-0 animate-[fadeInUp_0.9s_1.4s_ease_forwards]">
        <div className="w-px h-10 bg-white/20 animate-pulse" />
        <span className="text-white/20 text-[9px] tracking-[0.45em] uppercase serif">Scroll</span>
      </div>

      {/* ── Corner edition label ── */}
      <div className="absolute top-24 left-6 md:left-10 opacity-0 animate-[fadeInUp_0.8s_1.5s_ease_forwards]">
        <span
          className="text-white/15 text-[9px] tracking-[0.4em] uppercase serif writing-v-rl"
        >
          melifa_collection
        </span>
      </div>
    </section>
  )
}
