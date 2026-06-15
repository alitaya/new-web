import { faqs } from '@/data/faqs'
import FAQItem from '@/components/FAQItem'
import SectionTitle from '@/components/SectionTitle'
import CTASection from '@/components/CTASection'

export default function FAQPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-900 to-green-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,186,106,0.1),transparent)]" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">سوالات متداول</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed">
            پاسخ به رایج‌ترین سوالات مشتریان melifa_collection
          </p>
        </div>
      </div>

      {/* FAQ list */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
          <SectionTitle
            title="همه سوالات"
            subtitle="اگر پاسخ سوال خود را اینجا نیافتید، مستقیم با ما تماس بگیرید"
          />
          <div className="space-y-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.id} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Still have questions? */}
      <section className="section-padding bg-[#f8fdf5]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-4">هنوز سوال داری؟</h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            کارشناسان ما آماده پاسخگویی به تمام سوالات شما هستند. از طریق شبکه‌های اجتماعی یا فرم تماس با ما در ارتباط باشید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-pistachio hover:bg-pistachio-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              تماس با ما
            </a>
            {/* TODO: Replace #instagram with real Instagram URL */}
            <a
              href="#instagram"
              className="border-2 border-pistachio text-pistachio hover:bg-pistachio hover:text-white font-bold px-8 py-4 rounded-full transition-all duration-300"
            >
              پیام در اینستاگرام
            </a>
          </div>
        </div>
      </section>

      <CTASection
        title="آماده‌ای لباس رویاییت را سفارش بدی؟"
        primaryBtn={{ label: 'ثبت سفارش اختصاصی', href: '/custom-order' }}
        secondaryBtn={{ label: 'دیدن کالکشن‌ها', href: '/collections' }}
      />
    </div>
  )
}
