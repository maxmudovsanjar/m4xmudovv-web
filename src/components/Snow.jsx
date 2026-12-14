import { useEffect, useRef } from 'react'

// Natural falling snow rendered behind foreground content (z-0, 30 fps, varied depth/size/speed).
// Pauses when the tab is hidden and respects prefers-reduced-motion and the footer Effects switch.
export default function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) return
    const c = ref.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let flakes = []

    const mk = (top) => {
      const depth = Math.random()
      return {
        x: Math.random() * w,
        y: top ? -12 : Math.random() * h,
        r: 0.75 + depth * 1.9,
        s: 0.25 + depth * 0.65,
        d: Math.random() * 6.283,
        sway: 0.2 + Math.random() * 0.35,
        o: 0.18 + depth * 0.34,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(52, Math.max(20, w / 28)))
      while (flakes.length < n) flakes.push(mk(false))
      flakes.length = n
    }

    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (document.hidden || motion.matches || t - last < 33) return
      const k = last ? Math.min((t - last) / 16.7, 3) : 1
      last = t
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffffff'
      for (const f of flakes) {
        f.y += f.s * (0.65 + f.r * 0.32) * k
        f.d += 0.01 * k
        f.x += Math.sin(f.d) * f.sway * k
        if (f.y > h + 12) Object.assign(f, mk(true))
        if (f.x < -12) f.x = w + 12
        else if (f.x > w + 12) f.x = -12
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
