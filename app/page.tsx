import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { products } from '@/data/products'
import { faqs } from '@/data/faqs'

const featuredProducts = products.slice(0, 4)
const faqPreview = faqs.slice(0, 4)

const testimonials = [
  {
    name: 'نیلوفر رضایی',
    city: 'تهران',
    text: 'سرم الیکسیر رز melifa پوستم رو متحول کرد. بعد از ۳ هفته چین‌وچروک‌های ریزم به شکل چشمگیری کاهش پیدا کرد. یه محصول واقعاً لوکسه.',
    rating: 5,
  },
  {
    name: 'سپیده کریمی',
    city: 'اصفهان',
    text: 'عطر عود نویر یه تجربه کاملاً متفاوته. هر جا می‌رم همه ازم می‌پرسن چه عطری زدم. ماندگاریش باورنکردنیه.',
    rating: 5,
  },
  {
    name: 'مهناز احمدی',
    city: 'مشهد',
    text: 'مشاوره رایگان melifa خیلی کمکم کرد. محصول مناسب پوستم رو پیدا کردم و تحویل هم خیلی سریع بود.',
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen bg-[#0F0E0D] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-[#C9A84C]/5 absolute" />
          <div className="w-[400px] h-[400px] rounded-full border border-[#C9A84C]/8 absolute" />
          <div className="w-[200px] h-[200px] rounded-full border border-[#C9A84C]/12 absolute" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.07)_0%,_transparent_65%)]" />

        <div className="relative z-10 text-center px-6 pt-24 pb-20">
          <ScrollReveal variant="up" delay={0}>
            <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-10">
              melifa cosmetics · since 2024
            </span>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={150}>
            <h1 className="text-white leading-[0.95] mb-8" style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)', fontWeight: 200 }}>
              زیبایی
              <br />
              <span className="shimmer-gold serif" style={{ fontWeight: 300, fontStyle: 'italic' }}>
                بی‌نقص
              </span>
              <br />
              برای شما
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={350}>
            <p className="text-white/40 text-sm leading-loose max-w-md mx-auto mb-12">
              محصولات آرایشی لوکس با فرمول‌های طبیعی و علمی.<br />
              تجربه‌ای متفاوت از مراقبت روزانه.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={550}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/collections" className="btn-gold">مشاهده کالکشن</Link>
              <Link href="/consultation" className="btn-outline-gold">مشاوره رایگان</Link>
            </div>
          </ScrollReveal>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
            <span className="text-white text-[9px] tracking-[0.4em] uppercase">اسکرول</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent" />
          </div>
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="bg-[#FAF7F2] py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { icon: '◈', title: 'فرمول‌های طبیعی', desc: 'بیش از ۸۵٪ مواد اولیه با منشاء طبیعی، بدون پارابن و مواد مضر' },
              { icon: '◇', title: 'آزمایش‌شده', desc: 'تأییدیه وزارت بهداشت ایران و آزمایشگاه‌های معتبر اروپایی' },
              { icon: '◉', title: 'مشاوره رایگان', desc: 'متخصصان پوست ما آماده راهنمایی شما برای انتخاب بهترین محصول هستند' },
            ].map((item, i) => (
              <ScrollReveal key={i} variant="up">
                <div className="flex flex-col items-center gap-5">
                  <span className="text-[#C9A84C] text-3xl serif">{item.icon}</span>
                  <div className="w-8 h-px bg-[#C9A84C]/30" />
                  <h3 className="text-[#0F0E0D] text-sm tracking-wide font-medium">{item.title}</h3>
                  <p className="text-[#0F0E0D]/50 text-xs leading-loose max-w-[200px]">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-14">
              <div>
                <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-3">منتخب سردبیر</span>
                <h2 className="text-[#0F0E0D]" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
                  محصولات برتر
                </h2>
              </div>
              <Link href="/collections" className="link-gold text-[#0F0E0D]/40 text-[10px] tracking-[0.3em] uppercase hidden md:block">
                مشاهده همه ←
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p, i) => (
              <ScrollReveal key={p.id} variant="up">
                <Link href={`/collections/${p.slug}`} className="group block">
                  <div className={`relative aspect-[3/4] bg-gradient-to-br ${p.gradient} mb-4 overflow-hidden`}>
                    {p.badge && (
                      <span className="absolute top-3 right-3 z-10 bg-[#C9A84C] text-white text-[8px] tracking-[0.25em] uppercase px-2.5 py-1">
                        {p.badge}
                      </span>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white/10 serif" style={{ fontSize: '5rem', fontWeight: 200 }}>M</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                    <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/80 to-transparent">
                      <span className="text-white text-[9px] tracking-[0.3em] uppercase">مشاهده محصول</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[#C9A84C] text-[8px] tracking-[0.35em] uppercase block mb-1">{p.category}</span>
                    <h3 className="text-[#0F0E0D] text-sm font-medium mb-1">{p.name}</h3>
                    <p className="text-[#0F0E0D]/40 text-xs mb-2">{p.volume}</p>
                    <p className="text-[#0F0E0D] text-sm">{p.price.toLocaleString('fa-IR')} تومان</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-10 text-center md:hidden">
            <Link href="/collections" className="btn-outline-gold">مشاهده همه محصولات</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-[#0F0E0D] py-24 md:py-36 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <span className="text-[#C9A84C]/30 serif select-none" style={{ fontSize: 'clamp(5rem, 18vw, 12rem)', fontWeight: 200, lineHeight: 1 }}>
              &ldquo;
            </span>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <blockquote className="text-white leading-[1.6] -mt-4 md:-mt-10" style={{ fontSize: 'clamp(1.3rem, 3vw, 2.5rem)', fontWeight: 200 }}>
              melifa باور دارد که مراقبت از پوست یک{' '}
              <span className="text-[#C9A84C] serif italic">آیین روزانه</span>{' '}
              است، نه یک وظیفه. هر قطره‌ای که فرموله می‌کنیم، داستان یک لحظه خاص از{' '}
              <span className="text-[#C9A84C] serif italic">زیبایی اصیل</span> است.
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={350} className="mt-10">
            <div className="w-8 h-px bg-[#C9A84C] mx-auto mb-6" />
            <Link href="/about" className="text-white/20 text-[10px] tracking-[0.5em] uppercase hover:text-[#C9A84C] transition-colors">
              داستان ما ←
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <ScrollReveal className="mb-14">
            <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-3">تجربه مشتریان</span>
            <h2 className="text-[#0F0E0D]" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 300 }}>آن‌ها می‌گویند</h2>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <blockquote className="text-[#0F0E0D] leading-[1.6] mb-8" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)', fontWeight: 300 }}>
              «{testimonials[0].text}»
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={300} className="flex items-center gap-4 pb-12 mb-12 border-b border-[#C9A84C]/10">
            <div className="w-8 h-8 bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] text-sm serif">
              {testimonials[0].name[0]}
            </div>
            <div>
              <p className="text-[#0F0E0D] text-sm">{testimonials[0].name}</p>
              <p className="text-[#0F0E0D]/30 text-xs">{testimonials[0].city}</p>
            </div>
            <div className="flex gap-0.5 mr-auto">
              {[...Array(5)].map((_, j) => <span key={j} className="text-[#C9A84C] text-xs">★</span>)}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-10">
            {testimonials.slice(1).map((t, i) => (
              <ScrollReveal key={i}>
                <p className="text-[#0F0E0D]/50 text-sm leading-loose italic mb-4">«{t.text}»</p>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-px bg-[#C9A84C]" />
                  <p className="text-[#0F0E0D]/30 text-xs">{t.name} — {t.city}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FAF7F2] py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <ScrollReveal className="mb-12 text-center">
            <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-3">راهنما</span>
            <h2 className="text-[#0F0E0D]" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 300 }}>سوالات متداول</h2>
          </ScrollReveal>
          <div className="divide-y divide-[#C9A84C]/10">
            {faqPreview.map((faq) => (
              <ScrollReveal key={faq.id}>
                <details className="group py-5 cursor-pointer">
                  <summary className="flex items-center justify-between text-[#0F0E0D] text-sm font-medium list-none">
                    {faq.question}
                    <span className="text-[#C9A84C] transition-transform duration-300 group-open:rotate-45 flex-shrink-0 mr-4 text-lg leading-none">+</span>
                  </summary>
                  <p className="text-[#0F0E0D]/50 text-xs leading-loose mt-3 pe-8">{faq.answer}</p>
                </details>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-8 text-center">
            <Link href="/faq" className="text-[#C9A84C] text-[10px] tracking-[0.4em] uppercase hover:underline">
              مشاهده همه سوالات ←
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0F0E0D] py-28 md:py-40 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-10">شروع سفر زیبایی</span>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h2 className="text-white leading-[0.95] mb-10" style={{ fontSize: 'clamp(3rem, 12vw, 8rem)', fontWeight: 200 }}>
              آماده‌ای؟
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={350} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/consultation" className="btn-gold">مشاوره رایگان پوست</Link>
            <Link href="/collections" className="btn-outline-gold">مشاهده محصولات</Link>
          </ScrollReveal>
          <ScrollReveal delay={550} className="mt-16 flex justify-center gap-12">
            {[
              { n: '۸+', l: 'سال تجربه' },
              { n: '+۵۰۰۰', l: 'مشتری راضی' },
              { n: '۱۰۰٪', l: 'طبیعی' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-[#C9A84C] serif font-light" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)' }}>{s.n}</p>
                <p className="text-white/20 text-[9px] tracking-widest mt-1">{s.l}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
