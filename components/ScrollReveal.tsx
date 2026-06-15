'use client'

import React, { useEffect, useRef, ReactNode } from 'react'

type Variant = 'up' | 'scale' | 'left' | 'right' | 'clip'

interface Props {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  delay?: number
  variant?: Variant
  threshold?: number
}

const variantClass: Record<Variant, string> = {
  up:    'reveal',
  scale: 'reveal-scale',
  left:  'reveal-left',
  right: 'reveal-right',
  clip:  'clip-reveal',
}

const delayClass: Record<number, string> = {
  0:   '',
  150: 'delay-150',
  250: 'delay-250',
  350: 'delay-350',
  450: 'delay-450',
  550: 'delay-550',
  700: 'delay-700',
}

export default function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
  variant = 'up',
  threshold = 0.12,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const dc = delayClass[delay] ?? ''

  return (
    <div
      ref={ref}
      style={style}
      className={`${variantClass[variant]} ${dc} ${className}`}
    >
      {children}
    </div>
  )
}
