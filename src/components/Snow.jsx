import { useEffect, useRef } from 'react'

// Subtle ambient snow behind page content (z-0, low opacity, pauses when tab hidden or reduced-motion enabled).
export default function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let flakes = []

    const mk = (top) => ({
      x: Math.random() * w,
      y: top ? -10 : Math.random() * h,
      r: 0.7 + Math.random() * 1.4,
      s: 0.2 + Math.random() * 0.45,
      d: Math.random() * 6.28,
      o: 0.14 + Math.random() * 0.22,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(34, Math.max(14, w / 42)))
      while (flakes.length < n) flakes.push(mk(false))
      flakes.length = n
    }

    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (document.hidden || t - last < 33) return
      const k = Math.min((t - last) / 16.7, 3)
      last = t
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#fff'
      for (const f of flakes) {
        f.y += f.s * (0.6 + f.r * 0.35) * k
        f.d += 0.008 * k
        f.x += Math.sin(f.d) * 0.25 * k
        if (f.y > h + 10) Object.assign(f, mk(true))
        if (f.x < -10) f.x = w + 10
        else if (f.x > w + 10) f.x = -10
        ctx.globalAlpha = f.o
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, 6.283)
        ctx.fill()
      }
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
