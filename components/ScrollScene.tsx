'use client'

/**
 * ScrollScene
 * Makes a section taller than the viewport (heightVh default 180).
 * The inner `sticky` wrapper stays on screen while the outer scrolls.
 * Exposes scroll progress (0→1) as CSS custom prop --p on the inner wrapper,
 * so children can animate purely with CSS: opacity: calc(var(--p) * 2) etc.
 */
import { useEffect, useRef, ReactNode } from 'react'

interface Props {
  children: ReactNode
  heightVh?: number
  innerClass?: string
}

export default function ScrollScene({ children, heightVh = 180, innerClass = '' }: Props) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    let id = 0
    const tick = () => {
      const rect = outer.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return
      const p = Math.min(1, Math.max(0, -rect.top / scrollable))
      inner.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { cancelAnimationFrame(id); id = requestAnimationFrame(tick) }
    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(id) }
  }, [])

  return (
    <div ref={outerRef} style={{ height: `${heightVh}vh` }} className="relative">
      <div
        ref={innerRef}
        className={`sticky top-0 h-screen overflow-hidden ${innerClass}`}
        style={{ '--p': '0' } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  )
}
