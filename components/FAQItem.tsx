'use client'

import { useState } from 'react'
import type { FAQ } from '@/data/faqs'

interface FAQItemProps {
  faq: FAQ
}

export default function FAQItem({ faq }: FAQItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden hover:border-pistachio/50 transition-colors duration-300">
      <button
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-right bg-white hover:bg-[#f8fdf5] transition-colors duration-200"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-bold text-gray-900 text-base md:text-lg leading-relaxed">
          {faq.question}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full bg-pistachio/10 flex items-center justify-center text-pistachio font-bold text-xl transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0 bg-[#f8fdf5]">
          <div className="w-12 h-0.5 bg-pistachio/40 mb-3 mr-0" />
          <p className="text-gray-600 leading-relaxed text-base">{faq.answer}</p>
        </div>
      </div>
    </div>
  )
}
