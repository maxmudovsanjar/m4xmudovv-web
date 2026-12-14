import { useEffect, useRef } from 'react'

const clamp = (v) => Math.max(-1, Math.min(1, v))

// Smooth GPU-composited 3D tilt driven by pointer (and optional gentle sway / device orientation).
// Caches bounding rect, pauses off-screen via IntersectionObserver, and respects reduced-motion / no-fx.
export default function Tilt({ children, max = 6, deep = false, sway = false, className = '' }) {
  const box = useRef(null)
  const el = useRef(null)

  useEffect(() => {
    const b = box.current
    const t = el.current
    if (!b || !t) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let rect = null
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let raf = 0
    let visible = false

    const off = () => reduced.matches || document.documentElement.classList.contains('no-fx')

    const step = () => {
      if (off()) {
        cx = 0
        cy = 0
        t.style.transform = ''
        raf = 0
        return
      }
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      const done = Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002
      if (done) {
        cx = tx
        cy = ty
      }
      t.style.transform =
        cx === 0 && cy === 0 ? '' : `rotateX(${(-cy * max).toFixed(2)}deg) rotateY(${(cx * max).toFixed(2)}deg)`
      raf = done ? 0 : requestAnimationFrame(step)
    }

    const kick = () => {
      if (!raf && visible && !off()) raf = requestAnimationFrame(step)
    }

    const enter = () => {
      if (off()) return
      rect = b.getBoundingClientRect()
    }

    const move = (e) => {
      if (off()) return
      if (!rect) rect = b.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      tx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1)
      ty = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1)
      kick()
    }

    const leave = () => {
      tx = 0
      ty = 0
      kick()
    }

    const drop = () => {
      rect = null
    }

    const orient = (e) => {
      if (e.gamma == null || !visible || off()) return
      tx = clamp(e.gamma / 28)
      ty = clamp((e.beta - 50) / 28)
      kick()
    }

    const io = new IntersectionObserver(
      ([en]) => {
        visible = en.isIntersecting
        if (!visible) {
          cancelAnimationFrame(raf)
          raf = 0
        }
      },
      { rootMargin: '100px' }
    )

    io.observe(b)
    b.addEventListener('pointerenter', enter)
    b.addEventListener('pointermove', move, { passive: true })
    b.addEventListener('pointerleave', leave)
    b.addEventListener('pointercancel', leave)
    window.addEventListener('scroll', drop, { passive: true })
    window.addEventListener('resize', drop)

    const gyro =
      sway &&
      window.matchMedia('(pointer: coarse)').matches &&
      'DeviceOrientationEvent' in window &&
      typeof DeviceOrientationEvent.requestPermission !== 'function'
    if (gyro) window.addEventListener('deviceorientation', orient, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      b.removeEventListener('pointerenter', enter)
      b.removeEventListener('pointermove', move)
      b.removeEventListener('pointerleave', leave)
      b.removeEventListener('pointercancel', leave)
      window.removeEventListener('scroll', drop)
      window.removeEventListener('resize', drop)
      if (gyro) window.removeEventListener('deviceorientation', orient)
    }
  }, [max, sway])

  return (
    <div ref={box} style={{ perspective: 1300, touchAction: 'pan-y' }} className={className}>
      <div
        ref={el}
        className={`${sway ? 'tilt-sway ' : ''}relative h-full`}
        style={{ transformStyle: deep ? 'preserve-3d' : 'flat' }}
      >
        {children}
      </div>
    </div>
  )
}
