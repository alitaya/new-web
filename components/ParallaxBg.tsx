'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

interface Props {
  src: string
  alt: string
  /** 0 = no parallax, 1 = full speed. Default 0.35 */
  speed?: number
  priority?: boolean
  objectPosition?: string
}

export default function ParallaxBg({
  src,
  alt,
  speed = 0.35,
  priority = false,
  objectPosition = 'center top',
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const img  = imgRef.current
    if (!wrap || !img) return

    // Disable parallax on mobile — not worth the perf cost
    if (window.innerWidth < 768) return

    let animId = 0

    const update = () => {
      const rect = wrap.getBoundingClientRect()
      const pct  = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
      const offset = (pct - 0.5) * speed * 220 // max ±39px @ speed 0.35
      img.style.transform = `translateY(${offset}px)`
    }

    const onScroll = () => {
      cancelAnimationFrame(animId)
      animId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(animId)
    }
  }, [speed])

  return (
    // Outer ref tracks the section's rect
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      {/* Inner moves with parallax — oversized to hide gap at edges */}
      <div ref={imgRef} className="absolute inset-[-12%] will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>
    </div>
  )
}
