import Image from 'next/image'
import SectionTitle from '@/components/SectionTitle'
import CTASection from '@/components/CTASection'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-green-950 py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(143,186,106,0.15),transparent_60%)]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Circular logo mark on About page */}
          <div className="flex justify-center mb-8">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-pistachio/40 shadow-[0_0_40px_rgba(143,186,106,0.2)]">
              {/* TODO: swap /logo.png if renamed */}
              <Image src="/logo.png" alt="melifa_collection" fill sizes="96px" className="object-cover" />
            </div>
          </div>
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-pistachio" />
            <span className="text-pistachio text-sm tracking-widest">داستان ما</span>
            <div className="w-8 h-px bg-pistachio" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            درباره <span className="text-pistachio italic">melifa</span>
          </h1>
          <p className="text-gray-300 text-xl leading-relaxed max-w-2xl mx-auto">
            آتلیه‌ای که هر لباس را به یک شاهکار اختصاصی تبدیل می‌کند
          </p>
        </div>
      </div>

      {/* Brand Story */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Placeholder for brand image */}
            <div className="order-2 md:order-1">
              {/* TODO: Replace with <Image> component when real photos are available */}
              <div className="h-80 rounded-3xl bg-gradient-to-br from-gray-800 via-green-900 to-gray-900 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-5xl font-black italic tracking-widest mb-2">
                      melifa<span className="text-pistachio">_</span>
                    </div>
                    <div className="text-pistachio text-sm tracking-widest">آتلیه طراحی اختصاصی</div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-20 h-20 border border-pistachio/20 rounded-full" />
                <div className="absolute bottom-4 left-4 w-32 h-32 border border-pistachio/10 rounded-full" />
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-5">
              <h2 className="text-3xl font-black text-gray-900 leading-tight">
                از یک عشق به طراحی، یک آتلیه ساختیم
              </h2>
              <p className="text-gray-600 leading-relaxed">
                melifa_collection با این باور آغاز شد که هر زن لایق لباسی است که دقیقاً برای او ساخته شده باشد. نه لباسی که «تقریباً» اندازه‌اش باشد، نه رنگی که «شبیه» آن چیزی باشد که می‌خواهد.
              </p>
              <p className="text-gray-600 leading-relaxed">
                ما آتلیه‌ای هستیم که در آن هر سفارش با دقت و محبت پیش می‌رود. از لحظه‌ای که شما عکس لباس رویاییتان را ارسال می‌کنید، تا لحظه‌ای که لباس آماده را می‌پوشید — ما در هر قدم همراه شما هستیم.
              </p>
              <p className="text-gray-600 leading-relaxed">
                تخصص ما لباس‌های زنانه مجلسی، شب و فانتزی است. اما آنچه ما را متمایز می‌کند، دوخت کاملاً اختصاصی با سایز، رنگ و خرج‌کار دلخواه شماست.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="section-padding bg-[#f8fdf5]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-7xl text-pistachio/20 mb-4 leading-none">&ldquo;</div>
          <blockquote className="text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
            لباس شما، بازتاب شخصیت شماست.
            <br />
            ما آن را به زبان پارچه ترجمه می‌کنیم.
          </blockquote>
          <div className="w-16 h-1 bg-pistachio mx-auto rounded-full" />
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <SectionTitle title="ارزش‌های ما" subtitle="آنچه melifa_collection را به شما متعهد می‌کند" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '💎',
                title: 'کیفیت بی‌مصالحه',
                desc: 'از انتخاب پارچه تا آخرین بخیه، هیچ چیز کمتر از بهترین قابل قبول نیست.',
              },
              {
                icon: '🤝',
                title: 'احترام به سلیقه شما',
                desc: 'سلیقه شما اولویت ماست. مشاوره ما راهنمایی است، نه تحمیل.',
              },
              {
                icon: '⏱️',
                title: 'تحویل به موقع',
                desc: 'به موعد تحویل پایبندیم. برای مناسبت‌های مهم شما برنامه‌ریزی می‌کنیم.',
              },
              {
                icon: '🌿',
                title: 'دوستی با محیط زیست',
                desc: 'بسته‌بندی سازگار با محیط زیست و استفاده از پارچه‌های با کیفیت ایرانی.',
              },
              {
                icon: '🇮🇷',
                title: 'محصول ایرانی',
                desc: 'افتخار می‌کنیم که محصولمان ۱۰۰٪ ایرانی است و به صنعت داخلی کمک می‌کنیم.',
              },
              {
                icon: '✨',
                title: 'آینده‌نگری',
                desc: 'به زودی اکسسوری و محصولات زیبایی هم به مجموعه melifa اضافه خواهند شد.',
              },
            ].map((v, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-gray-100 hover:border-pistachio/40 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-black text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future vision */}
      <section className="section-padding bg-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-5">
            آینده <span className="text-pistachio">melifa</span>
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            در آینده نزدیک، دنیای melifa_collection گسترش می‌یابد. علاوه بر لباس‌های زنانه، اکسسوری‌های دست‌ساز، محصولات زیبایی و مکمل‌های مد به مجموعه ما اضافه خواهند شد. یک دنیای کامل از زیبایی، دقیقاً طبق سلیقه شما.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['👗 لباس زنانه', '💍 اکسسوری', '💄 محصولات زیبایی', '👜 کیف دست‌ساز'].map(
              (item, i) => (
                <span
                  key={i}
                  className="bg-pistachio/10 border border-pistachio/30 text-pistachio px-4 py-2 rounded-full text-sm"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      <CTASection
        title="بیا با هم یک لباس خاص بسازیم"
        subtitle="مشاوره رایگان، بدون تعهد، کاملاً اختصاصی"
        primaryBtn={{ label: 'شروع سفارش', href: '/custom-order' }}
        secondaryBtn={{ label: 'تماس با ما', href: '/contact' }}
      />
    </div>
  )
}
