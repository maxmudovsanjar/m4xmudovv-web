import { useEffect, useRef } from 'react'

// Light falling snow on a canvas (30 fps, time-based). Turned off with the Effects switch in the footer.
export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf, last = 0, flakes = []
    const mk = (top) => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: 0.8 + Math.random() * 2.2, s: 0.25 + Math.random() * 0.7, d: Math.random() * 6.28, o: 0.35 + Math.random() * 0.5 })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      w = window.innerWidth; h = window.innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(44, Math.max(18, w / 32)))
      while (flakes.length < n) flakes.push(mk(false))
      flakes.length = n
    }
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (t - last < 33) return
      const k = Math.min((t - last) / 16.7, 3); last = t
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#fff'
      for (const f of flakes) {
        f.y += f.s * (0.6 + f.r * 0.35) * k; f.d += 0.01 * k; f.x += Math.sin(f.d) * 0.35 * k
        if (f.y > h + 10) Object.assign(f, mk(true))
        if (f.x < -10) f.x = w + 10; else if (f.x > w + 10) f.x = -10
        ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill()
      }
    }
    resize(); raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] h-full w-full" />
}
