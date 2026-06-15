import type { Metadata } from 'next'
import { Vazirmatn } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'melifa_collection | شخصی‌دوزی لباس زنانه',
  description:
    'طراحی و دوخت اختصاصی لباس زنانه، لباس مجلسی و لباس شب با انتخاب رنگ، سایز و خرج‌کار دلخواه شما.',
  keywords: 'لباس مجلسی، دوخت اختصاصی، لباس شب، لباس سفارشی، شخصی‌دوزی',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'melifa_collection | شخصی‌دوزی لباس زنانه',
    description: 'طراحی و دوخت اختصاصی لباس زنانه با سایز و سلیقه شما',
    locale: 'fa_IR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className={`${vazirmatn.className} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
