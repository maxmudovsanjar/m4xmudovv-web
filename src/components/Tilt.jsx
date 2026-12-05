import { useEffect, useRef } from 'react'

const clamp = (v) => Math.max(-1, Math.min(1, v))

// 3D tilt driven by mouse, touch or device orientation, plus a gentle idle sway (CSS, compositor-only)
// so every device sees depth. One rAF loop that sleeps when settled or off-screen.
export default function Tilt({ children, max = 8, deep = false, className = '' }) {
  const box = useRef(null), el = useRef(null)
  useEffect(() => {
    const b = box.current, t = el.current
    let rect = null, tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, visible = false
    const step = () => {
      cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16
      const done = Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002
      if (done) { cx = tx; cy = ty }
      t.style.transform = `rotateX(${(-cy * max).toFixed(2)}deg) rotateY(${(cx * max).toFixed(2)}deg)`
      raf = done ? 0 : requestAnimationFrame(step)
    }
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(step) }
    const off = () => document.documentElement.classList.contains('no-fx')
    const move = (e) => {
      if (off()) return
      if (!rect) rect = b.getBoundingClientRect() // measured once, not on every move
      tx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1); ty = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1); kick()
    }
    const leave = () => { tx = 0; ty = 0; kick() }
    const enter = () => { rect = b.getBoundingClientRect() }
    const drop = () => { rect = null }
    const orient = (e) => { if (e.gamma == null || !visible || off()) return; tx = clamp(e.gamma / 25); ty = clamp((e.beta - 50) / 25); kick() }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!visible) { cancelAnimationFrame(raf); raf = 0 } }, { rootMargin: '100px' })
    io.observe(b)
    b.addEventListener('pointerenter', enter); b.addEventListener('pointermove', move, { passive: true })
    b.addEventListener('pointerleave', leave); b.addEventListener('pointercancel', leave)
    window.addEventListener('scroll', drop, { passive: true }); window.addEventListener('resize', drop)
    const gyro = window.matchMedia('(pointer: coarse)').matches && 'DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function'
    if (gyro) window.addEventListener('deviceorientation', orient, { passive: true })
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      b.removeEventListener('pointerenter', enter); b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); b.removeEventListener('pointercancel', leave)
      window.removeEventListener('scroll', drop); window.removeEventListener('resize', drop); window.removeEventListener('deviceorientation', orient)
    }
  }, [max])
  return (
    <div ref={box} style={{ perspective: 1400, touchAction: 'pan-y' }} className={className}>
      <div ref={el} className="tilt-sway relative" style={{ transformStyle: deep ? 'preserve-3d' : 'flat' }}>{children}</div>
    </div>
  )
}
