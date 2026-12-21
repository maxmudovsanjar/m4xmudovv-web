import { useEffect, useRef } from 'react'

// Subtle scroll-driven ambient light: two soft glows and a thin ring drift at different speeds (parallax)
// and fade in as the page is scrolled. Transform/opacity only, one passive scroll listener, no filters.
// With reduced motion it stays still.
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))

export default function ScrollAmbient() {
  const a = useRef(null)
  const b = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let cur = reduce ? 0.35 : 0
    let target = cur

    const apply = (p) => {
      const vh = window.innerHeight
      const fade = clamp(p * 9) // appears smoothly during the first scroll
      a.current.style.transform = `translate3d(${-8 + p * 22}vw, ${p * -vh * 1.1}px, 0)`
      a.current.style.opacity = (0.55 * fade).toFixed(3)
      b.current.style.transform = `translate3d(${12 - p * 26}vw, ${vh * 0.45 - p * vh * 1.6}px, 0)`
      b.current.style.opacity = (0.5 * fade).toFixed(3)
      ring.current.style.transform = `translate3d(0, ${vh * 0.2 - p * vh * 0.7}px, 0) scale(${(0.75 + p * 1.1).toFixed(3)})`
      ring.current.style.opacity = (0.9 * fade * (1 - clamp((p - 0.55) / 0.45) * 0.6)).toFixed(3)
    }
    const tick = () => {
      cur += (target - cur) * 0.12
      if (Math.abs(target - cur) < 0.0005) cur = target
      apply(cur)
      raf = cur === target ? 0 : requestAnimationFrame(tick)
    }
    const read = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      target = clamp(window.scrollY / max)
      if (!raf) raf = requestAnimationFrame(tick)
    }

    apply(cur)
    if (reduce) return undefined
    read()
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden">
      <div
        ref={a}
        className="absolute left-[8%] top-[55%] h-[60vmax] w-[60vmax] max-w-[900px] rounded-full will-change-transform"
        style={{ opacity: 0, background: 'radial-gradient(closest-side, rgba(255,255,255,.075), transparent)' }}
      />
      <div
        ref={b}
        className="absolute right-[2%] top-[20%] h-[55vmax] w-[55vmax] max-w-[800px] rounded-full will-change-transform"
        style={{ opacity: 0, background: 'radial-gradient(closest-side, rgba(170,200,240,.06), transparent)' }}
      />
      <div
        ref={ring}
        className="absolute left-1/2 top-1/2 -ml-[360px] -mt-[360px] h-[720px] w-[720px] rounded-full border border-white/[0.07] will-change-transform"
        style={{ opacity: 0 }}
      />
    </div>
  )
}
