/**
 * Homepage — Fashion Reel Experience
 * ─────────────────────────────────────────
 * 7 full-screen frames. Text lives ON images.
 * Photography is the design. Words are the accent.
 * ─────────────────────────────────────────
 */

import Image from 'next/image'
import Link from 'next/link'
import Hero          from '@/components/Hero'
import DressCarousel from '@/components/DressCarousel'
import ParallaxBg    from '@/components/ParallaxBg'
import ScrollReveal  from '@/components/ScrollReveal'
import ScrollScene   from '@/components/ScrollScene'
import FAQItem       from '@/components/FAQItem'
import { faqs }     from '@/data/faqs'

// ─── content (same data, new visual treatment) ───────────────────────────────

const steps = [
  { n: '۰۱', t: 'ارسال عکس یا انتخاب مدل' },
  { n: '۰۲', t: 'مشاوره، رنگ و خرج‌کار'   },
  { n: '۰۳', t: 'اندازه‌گیری و دوخت'       },
  { n: '۰۴', t: 'تحویل لباس نهایی'          },
]

const testimonials = [
  { name: 'مریم احمدی', city: 'تهران',   text: 'لباس مجلسیم رو از melifa سفارش دادم. دقیقاً همون چیزی بود که تو ذهنم داشتم. کیفیت دوخت فوق‌العاده بود!' },
  { name: 'سارا کریمی', city: 'اصفهان', text: 'از اصفهان سفارش دادم. اندازه‌گیری آنلاین خیلی راحت بود و لباس کاملاً اندازه‌ام بود.' },
  { name: 'فاطمه نوری', city: 'مشهد',   text: 'لباس شبم برای مهمانی رسمی از melifa بود. همه ازم پرسیدن از کجا خریدم. حتماً دوباره سفارش می‌دم.' },
]

// TODO: reorder these to control which dress appears in each frame
const IMG = {
  statement:  '/images/IMG_7352.jpg',
  tailoring:  '/images/IMG_7356.jpg',
  dreamDress: '/images/IMG_7349.jpg',
  cta:        '/images/IMG_7362.jpg',
  gallery: [
    '/images/IMG_7350.jpg', '/images/IMG_7351.jpg', '/images/IMG_7353.jpg',
    '/images/IMG_7354.jpg', '/images/IMG_7355.jpg', '/images/IMG_7357.jpg',
    '/images/IMG_7358.jpg', '/images/IMG_7359.jpg', '/images/IMG_7361.jpg',
    '/images/IMG_7363.jpg',
  ],
}

const faqPreview = faqs.slice(0, 4)

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>

      {/* ══════════════════════════════════════════════════
          FRAME 1 — HERO
          Ken Burns dress, massive headline, centered.
      ══════════════════════════════════════════════════ */}
      <Hero />


      {/* ══════════════════════════════════════════════════
          FRAME 2 — STATEMENT
          Sticky scene: image stays, words fill the screen.
          180 vh = user "lives" in the frame for a beat.
          (Replaces: Brand Promise section)
      ══════════════════════════════════════════════════ */}
      <ScrollScene heightVh={180}>

        {/* Full-bleed parallax dress */}
        <ParallaxBg src={IMG.statement} alt="melifa statement" speed={0.2} />
        <div className="absolute inset-0 bg-black/60" />

        {/* Centered giant statement */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">

          <ScrollReveal variant="up" delay={0}>
            <span className="text-pistachio text-[10px] tracking-[0.6em] uppercase serif block mb-10">
              melifa_collection
            </span>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={150}>
            <h2
              className="text-white text-shadow-lg leading-[1.0]"
              style={{ fontSize: 'clamp(2.8rem, 9vw, 7.5rem)', fontWeight: 300 }}
            >
              هر لباس
              <br />
              <em className="not-italic font-bold text-pistachio-light">فقط یک بار</em>
              <br />
              خلق می‌شود
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={400} className="mt-14">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/custom-order"
                className="border border-white/30 text-white px-8 py-4 text-xs tracking-[0.35em] uppercase hover:bg-white hover:text-black transition-all duration-400 backdrop-blur-sm"
              >
                سفارش اختصاصی
              </Link>
              <Link
                href="/about"
                className="text-white/40 text-xs tracking-[0.3em] uppercase hover:text-white transition-colors serif"
              >
                داستان ما ←
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Three brand promises — bottom strip */}
        <div className="absolute bottom-0 inset-x-0 z-10 bg-gradient-to-t from-black/80 to-transparent pt-16 pb-8">
          <div className="flex flex-col sm:flex-row items-end justify-center gap-8 sm:gap-16 px-8 text-center">
            {[
              'دوخت اختصاصی برای سایز شما',
              'انتخاب رنگ پارچه و خرج‌کار',
              'طراحی بر اساس عکس مدل دلخواه',
            ].map((t, i) => (
              <ScrollReveal key={i} delay={200 + i * 120} variant="up">
                <p className="text-white/50 text-xs tracking-widest">{t}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollScene>


      {/* ══════════════════════════════════════════════════
          FRAME 3 — SIGNATURE DRESS SHOWCASE
          Horizontal snap-swipe reel.
          (Replaces: Featured Collections grid)
      ══════════════════════════════════════════════════ */}
      <DressCarousel />


      {/* ══════════════════════════════════════════════════
          FRAME 4 — CUSTOM TAILORING STORY
          Full-screen image. Steps as floating text.
          (Replaces: Steps section)
      ══════════════════════════════════════════════════ */}
      <section className="relative h-screen overflow-hidden bg-black">
        <ParallaxBg src={IMG.tailoring} alt="دوخت اختصاصی" speed={0.25} />
        <div className="absolute inset-0 bg-black/70" />

        {/* Top label */}
        <div className="absolute top-28 inset-x-0 flex justify-center z-10">
          <ScrollReveal variant="up">
            <span className="text-pistachio text-[10px] tracking-[0.55em] uppercase serif">
              فرآیند · از ایده تا لباس
            </span>
          </ScrollReveal>
        </div>

        {/* Center: ONE big statement */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-8">
          <ScrollReveal variant="up" delay={150}>
            <h2
              className="text-white text-shadow-lg leading-[1.1]"
              style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', fontWeight: 200 }}
            >
              از ذهن شما<br />
              تا<br />
              <span className="text-pistachio-light" style={{ fontWeight: 700 }}>لباس رویایی‌تان</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Steps as bottom horizontal list — ultra minimal */}
        <div className="absolute bottom-0 inset-x-0 z-10 pb-10">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <ScrollReveal key={i} delay={150 + i * 120} variant="up">
                <div className="text-center">
                  <span className="text-pistachio/30 serif block" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
                    {s.n}
                  </span>
                  <p className="text-white/50 text-xs leading-snug mt-2">{s.t}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={700} className="text-center mt-8">
            <Link
              href="/custom-order"
              className="inline-block text-white/30 text-[10px] tracking-[0.4em] uppercase serif hover:text-pistachio transition-colors"
            >
              شروع سفارش ←
            </Link>
          </ScrollReveal>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════
          FRAME 5 — DREAM DRESS
          Full-screen editorial. Text on image.
          (Replaces: Send Dream Dress + VIP Quote)
      ══════════════════════════════════════════════════ */}
      <section className="relative h-screen overflow-hidden bg-black">
        <ParallaxBg src={IMG.dreamDress} alt="لباس رویایی" speed={0.3} />
        {/* Heavy dark at bottom where text lives */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-20">
          <div className="max-w-3xl mx-auto text-center px-6">

            <ScrollReveal variant="up" delay={0}>
              <span className="text-pistachio text-[10px] tracking-[0.55em] uppercase serif block mb-8">
                ارسال عکس · مشاوره رایگان
              </span>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={150}>
              <h2
                className="text-white text-shadow-lg leading-[1.05] mb-8"
                style={{ fontSize: 'clamp(2.5rem, 9vw, 7rem)', fontWeight: 300 }}
              >
                عکس لباس<br />
                رویاییت را<br />
                <span className="font-bold text-pistachio-light">بفرست</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={350} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* TODO: Replace #instagram with real Instagram URL */}
              <a
                href="#instagram"
                className="inline-flex items-center gap-3 bg-white text-black px-7 py-4 text-xs tracking-[0.3em] uppercase hover:bg-pistachio hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                اینستاگرام
              </a>
              {/* TODO: Replace #telegram with real Telegram URL */}
              <a
                href="#telegram"
                className="inline-flex items-center gap-3 border border-white/30 text-white/70 px-7 py-4 text-xs tracking-[0.3em] uppercase hover:border-pistachio hover:text-pistachio transition-all duration-300 backdrop-blur-sm"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                تلگرام
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════
          FRAME 6 — GALLERY WALL
          Edge-to-edge. No wrapper. Images talk.
          Embedded VIP quote in the middle.
          (Replaces: Gallery + VIP quote section)
      ══════════════════════════════════════════════════ */}
      <section className="bg-black">

        {/* Top label — barely visible */}
        <div className="text-center pt-14 pb-6">
          <ScrollReveal variant="up">
            <span className="text-white/20 text-[10px] tracking-[0.6em] uppercase serif">
              گالری آتلیه · نمونه‌های طراحی‌شده
            </span>
          </ScrollReveal>
        </div>

        {/* True edge-to-edge image wall — no horizontal padding */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-1 space-y-1 px-1">
          {IMG.gallery.slice(0, 6).map((src, i) => {
            const tall = i === 0 || i === 4
            return (
              <ScrollReveal
                key={src}
                variant="scale"
                delay={(i % 3) * 100}
                className={`break-inside-avoid overflow-hidden relative group block ${
                  tall ? 'aspect-[3/4]' : 'aspect-square'
                }`}
              >
                <Image
                  src={src}
                  alt="melifa_collection"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-500 flex items-center justify-center">
                  <Link
                    href="/custom-order"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-[0.3em] uppercase bg-pistachio px-4 py-2"
                  >
                    سفارش مشابه
                  </Link>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        {/* ── VIP QUOTE — embedded in the gallery ── */}
        <div className="py-24 md:py-36 text-center px-8">
          <ScrollReveal variant="up">
            <p
              className="text-white/10 serif select-none leading-none"
              style={{ fontSize: 'clamp(6rem, 20vw, 16rem)', fontWeight: 300 }}
            >
              &ldquo;
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={150} className="-mt-8 md:-mt-14">
            <blockquote
              className="text-white text-shadow-lg mx-auto"
              style={{ fontSize: 'clamp(1.6rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.35, maxWidth: '20ch' }}
            >
              هر لباس، یک نسخه اختصاصی از{' '}
              <span className="text-pistachio">شخصیت شما</span>ست.
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={350} className="mt-10">
            <div className="w-8 h-px bg-pistachio mx-auto mb-5" />
            <Link
              href="/gallery"
              className="text-white/20 text-[10px] tracking-[0.5em] uppercase serif hover:text-pistachio transition-colors"
            >
              دیدن گالری کامل ←
            </Link>
          </ScrollReveal>
        </div>

        {/* Second gallery row */}
        <div className="columns-2 md:columns-4 gap-1 space-y-1 px-1 pb-1">
          {IMG.gallery.slice(6).map((src, i) => (
            <ScrollReveal
              key={src}
              variant="scale"
              delay={i * 80}
              className="break-inside-avoid overflow-hidden relative group block aspect-square"
            >
              <Image
                src={src}
                alt="melifa_collection"
                fill
                sizes="25vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-500 flex items-center justify-center">
                <Link
                  href="/custom-order"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-[0.3em] uppercase bg-pistachio px-4 py-2"
                >
                  سفارش مشابه
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>


      {/* ══════════════════════════════════════════════════
          TESTIMONIALS + FAQ — compact white break
          (Intentional rhythm pause between dark frames)
      ══════════════════════════════════════════════════ */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 md:px-10">

          <ScrollReveal className="mb-14">
            <span className="text-pistachio text-[10px] tracking-[0.55em] uppercase serif">مشتریان ما می‌گویند</span>
          </ScrollReveal>

          {/* Featured testimonial — big */}
          <ScrollReveal delay={150}>
            <blockquote
              className="text-gray-900 leading-[1.45] mb-10"
              style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.5rem)', fontWeight: 300 }}
            >
              «{testimonials[0].text}»
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={300} className="flex items-center gap-4 pb-12 mb-12 border-b border-gray-100">
            <div className="w-8 h-8 rounded-full bg-pistachio/15 flex items-center justify-center text-pistachio text-sm font-bold serif">
              {testimonials[0].name[0]}
            </div>
            <div>
              <p className="text-gray-900 text-sm font-semibold">{testimonials[0].name}</p>
              <p className="text-gray-400 text-xs">{testimonials[0].city}</p>
            </div>
            <div className="flex gap-0.5 mr-auto">
              {[...Array(5)].map((_, j) => <span key={j} className="text-pistachio text-xs">★</span>)}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.slice(1).map((t, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <p className="text-gray-500 text-sm leading-relaxed italic mb-4">«{t.text}»</p>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-px bg-pistachio" />
                  <p className="text-gray-400 text-xs tracking-wider">{t.name} — {t.city}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-20 pt-16 border-t border-gray-100">
            <ScrollReveal className="mb-10">
              <span className="text-pistachio text-[10px] tracking-[0.55em] uppercase serif block mb-3">سوالات متداول</span>
              <h2 className="text-gray-900" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 300 }}>
                پاسخ به مهم‌ترین سوالات
              </h2>
            </ScrollReveal>
            <div className="divide-y divide-gray-100">
              {faqPreview.map((faq, i) => (
                <ScrollReveal key={faq.id} delay={i * 80}>
                  <FAQItem faq={faq} />
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal className="mt-8">
              <Link href="/faq" className="link-editorial text-gray-400 text-[10px] tracking-[0.4em] uppercase serif hover:text-pistachio transition-colors">
                دیدن تمام سوالات ←
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════
          FRAME 7 — FINAL CTA
          Full-screen. One question. Two buttons.
          (Replaces: Final CTA section)
      ══════════════════════════════════════════════════ */}
      <section className="relative h-screen overflow-hidden bg-black">
        <ParallaxBg src={IMG.cta} alt="سفارش لباس اختصاصی" speed={0.2} />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">

          <ScrollReveal variant="up" delay={0}>
            <span className="text-pistachio text-[10px] tracking-[0.6em] uppercase serif block mb-10">
              شروع سفر · مشاوره رایگان
            </span>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={150}>
            <h2
              className="text-white text-shadow-lg leading-[0.95] mb-12"
              style={{ fontSize: 'clamp(4rem, 16vw, 13rem)', fontWeight: 200 }}
            >
              آماده‌ای؟
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={400} className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/custom-order"
              className="bg-pistachio text-white px-10 py-4 text-xs tracking-[0.35em] uppercase hover:bg-pistachio-dark transition-colors duration-300"
            >
              سفارش لباس اختصاصی
            </Link>
            {/* TODO: Replace #telegram with real Telegram URL */}
            <a
              href="#telegram"
              className="border border-white/25 text-white/70 px-10 py-4 text-xs tracking-[0.35em] uppercase hover:border-pistachio hover:text-pistachio transition-all duration-300 backdrop-blur-sm"
            >
              تماس در تلگرام
            </a>
          </ScrollReveal>

          {/* Stats row — subtle, bottom */}
          <ScrollReveal variant="up" delay={700} className="absolute bottom-12 inset-x-0 flex justify-center gap-12">
            {[
              { n: '+۱۵', l: 'مدل طراحی‌شده' },
              { n: '۱۰۰٪', l: 'شخصی‌دوزی' },
              { n: 'سراسر', l: 'ایران' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-pistachio serif font-light" style={{ fontSize: 'clamp(1rem, 3vw, 1.8rem)' }}>{s.n}</p>
                <p className="text-white/25 text-[9px] tracking-widest mt-1">{s.l}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

    </>
  )
}
