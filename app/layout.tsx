import type { Metadata } from 'next'
import { Vazirmatn } from 'next/font/google'
import './globals.css'
import PublicLayoutShell from '@/components/PublicLayoutShell'

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'melifa cosmetics | زیبایی لوکس ایرانی',
  description: 'محصولات آرایشی و مراقبتی لوکس با بهترین مواد طبیعی جهان. مشاوره رایگان پوست، ارسال به سراسر ایران.',
  keywords: 'لوازم آرایشی، مراقبت پوست، سرم، عطر، کرم، لوکس، ایرانی',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  openGraph: {
    title: 'melifa cosmetics | زیبایی لوکس ایرانی',
    description: 'تجربه زیبایی لوکس با فرمول‌هایی از بهترین مواد طبیعی جهان',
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
        <PublicLayoutShell>{children}</PublicLayoutShell>
      </body>
    </html>
  )
}
