'use client'

import Link from 'next/link'

interface Props {
  productSlug: string
  productName: string
}

export default function ProductConsultationCTA({ productSlug, productName }: Props) {
  const whatsappMsg = encodeURIComponent(`سلام، می‌خواهم درباره محصول «${productName}» مشاوره بگیرم.`)
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP?.replace(/^0/, '') ?? '9123456789'

  return (
    <div className="border border-[#C9A84C]/20 bg-[#FBF5E9] p-5">
      <p className="text-[#C9A84C] text-[10px] tracking-[0.3em] uppercase mb-2">مشاوره تخصصی</p>
      <p className="text-[#0F0E0D]/70 text-xs leading-loose mb-4">
        مطمئن نیستید این محصول برای پوست شما مناسب است؟ کارشناسان ما کمک می‌کنند.
      </p>
      <div className="flex flex-col gap-2">
        <Link
          href={`/consultation?product=${productSlug}`}
          className="text-center text-[10px] tracking-[0.25em] uppercase border border-[#C9A84C] text-[#C9A84C] py-2.5 hover:bg-[#C9A84C] hover:text-white transition-all duration-200"
        >
          درخواست مشاوره برای این محصول
        </Link>
        <a
          href={`https://wa.me/98${waNumber}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-[10px] tracking-[0.25em] uppercase bg-[#25D366] text-white py-2.5 hover:bg-[#1da854] transition-colors"
        >
          💬 سوال در واتساپ
        </a>
      </div>
    </div>
  )
}
