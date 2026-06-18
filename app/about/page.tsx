import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

const values = [
  {
    icon: '◈',
    title: 'طبیعی اما علمی',
    desc: 'باور داریم طبیعت بهترین داروخانه است. اما نه بدون علم. فرمول‌های ما ترکیب هوشمند مواد طبیعی با علم مدرن درماتولوژی هستند.',
  },
  {
    icon: '◇',
    title: 'لوکس در دسترس',
    desc: 'لوکس بودن به معنی گران بودن نیست. ما بهترین مواد اولیه جهان را با قیمتی منصفانه به دست ایرانی‌ها می‌رسانیم.',
  },
  {
    icon: '◉',
    title: 'بدون آزمایش حیوانی',
    desc: 'تمام محصولات melifa بدون آزمایش روی حیوانات توسعه یافته‌اند. زیبایی نباید به قیمت درد دیگری باشد.',
  },
  {
    icon: '◫',
    title: 'پایداری محیطی',
    desc: 'بسته‌بندی‌های بازیافت‌پذیر، فرمول‌های زیست‌تجزیه‌پذیر، و زنجیره تأمین پایدار — برای آینده‌ای که لایق آن هستیم.',
  },
]

const team = [
  { name: 'دکتر سارا ملکی', role: 'بنیان‌گذار و متخصص پوست', years: '۱۲ سال تجربه' },
  { name: 'نیلوفر رضوی', role: 'مدیر فرمولاسیون', years: 'دکترا شیمی آلی' },
  { name: 'مهناز جعفری', role: 'مدیر تجربه مشتری', years: '۸ سال در زیبایی' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F0E0D] pt-36 pb-28 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <span className="text-[#C9A84C] text-[9px] tracking-[0.7em] uppercase serif block mb-8">درباره ما</span>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <h1 className="text-white mb-8" style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', fontWeight: 200, lineHeight: 0.95 }}>
              داستان
              <br />
              <span className="text-[#C9A84C] serif italic">melifa</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={350}>
            <p className="text-white/40 text-sm leading-loose max-w-lg">
              melifa در سال ۱۴۰۳ با یک باور ساده متولد شد: زنان ایرانی لایق بهترین‌اند —
              محصولاتی که واقعاً کار می‌کنند، از مواد اولیه‌ای که می‌شناسیم و به آن‌ها اعتماد داریم.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#FAF7F2] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="space-y-6 text-[#0F0E0D]/60 text-sm leading-loose">
                <p>
                  همه چیز از یک سوال شروع شد: چرا پیدا کردن محصول آرایشی که واقعاً برای پوست ایرانی مناسب باشد اینقدر سخت است؟
                </p>
                <p>
                  دکتر سارا ملکی، متخصص پوست با ۱۲ سال تجربه، این سوال را با خودش به آزمایشگاه برد. نتیجه: فرمول‌هایی که پوست‌های تیره‌تر، آب‌وهوای گرم‌تر، و نیازهای خاص زنان ایرانی را در نظر می‌گیرند.
                </p>
                <p>
                  melifa یعنی ترکیب علم مدرن پوست‌شناسی با بهترین مواد طبیعی که از باغ‌های گل رز دمشق تا جنگل‌های آرگان مراکش انتخاب شده‌اند.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="left">
              <div className="aspect-square bg-[#0F0E0D] flex items-center justify-center">
                <div className="text-center">
                  <span className="text-[#C9A84C]/30 serif" style={{ fontSize: '8rem', fontWeight: 200 }}>M</span>
                  <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mt-2">since 2024</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <ScrollReveal className="mb-14">
            <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-3">ارزش‌ها</span>
            <h2 className="text-[#0F0E0D]" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
              آنچه باور داریم
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={i} variant="up">
                <div className="space-y-4">
                  <span className="text-[#C9A84C] text-2xl serif">{v.icon}</span>
                  <div className="w-6 h-px bg-[#C9A84C]/30" />
                  <h3 className="text-[#0F0E0D] text-sm font-medium">{v.title}</h3>
                  <p className="text-[#0F0E0D]/50 text-xs leading-loose">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#0F0E0D] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <ScrollReveal className="mb-14 text-center">
            <span className="text-[#C9A84C] text-[9px] tracking-[0.55em] uppercase serif block mb-3">تیم</span>
            <h2 className="text-white" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>
              پشت melifa
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={i} variant="up">
                <div className="border border-white/5 p-8 text-center hover:border-[#C9A84C]/20 transition-colors duration-300">
                  <div className="w-14 h-14 bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C] text-xl serif mx-auto mb-5">
                    {member.name[0]}
                  </div>
                  <h3 className="text-white text-sm font-medium mb-1">{member.name}</h3>
                  <p className="text-[#C9A84C] text-[10px] tracking-wide mb-2">{member.role}</p>
                  <p className="text-white/30 text-[10px]">{member.years}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#FAF7F2] py-20">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { n: '+۵۰۰۰', l: 'مشتری راضی' },
            { n: '۳۶', l: 'محصول منحصربه‌فرد' },
            { n: '۸۵٪+', l: 'مواد طبیعی' },
            { n: '۰', l: 'آزمایش روی حیوان' },
          ].map((s, i) => (
            <ScrollReveal key={i} variant="up">
              <p className="text-[#C9A84C] serif font-light mb-2" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>{s.n}</p>
              <p className="text-[#0F0E0D]/40 text-xs tracking-wide">{s.l}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 text-center px-6">
        <ScrollReveal>
          <h2 className="text-[#0F0E0D] mb-6" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 300 }}>
            با ما آشنا شوید
          </h2>
          <p className="text-[#0F0E0D]/40 text-sm mb-8 max-w-sm mx-auto">
            از مشاوره رایگان پوست تا کالکشن کامل محصولات
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/consultation" className="btn-gold">مشاوره رایگان</Link>
            <Link href="/collections" className="btn-outline-gold">مشاهده محصولات</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
