import { useEffect, useRef, useState } from 'react'
import { Heart, Monitor, Layers } from 'lucide-react'
import { SCREENS, LOGO_RATIO } from '../constants'

// Scroll-driven 3D laptop. CSS 3D transforms only; scroll progress (0..1) drives lid, camera and screen glow.
// Reduced motion: the laptop is shown open and static.
const W = 760 // laptop width in px (scaled down to fit narrow screens)
const H = 475 // lid height
const D = 470 // base depth
const LID_CLOSED = -89
const LID_OPEN = 12

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

const chips = [
  { Icon: Heart, label: 'Favorites', pos: 'left-[5%] top-[30%]' },
  { Icon: Monitor, label: 'Set as Wallpaper', pos: 'right-[5%] top-[22%]' },
  { Icon: Layers, label: 'Playlists', pos: 'right-[9%] top-[62%]' },
]

export default function LaptopScroll() {
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const track = useRef(null)
  const fit = useRef(null)
  const rig = useRef(null)
  const lid = useRef(null)
  const glow = useRef(null)
  const dark = useRef(null)
  const cap = useRef(null)
  const chipBox = useRef(null)

  useEffect(() => {
    const tr = track.current
    if (!tr) return
    let scale = 1
    let target = reduced ? 1 : 0
    let cur = target
    let raf = 0

    const measure = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      scale = Math.min(1, ((vw - 28) / W) * 0.8, (vh - 90) / (H + 150))
    }

    const apply = (raw) => {
      const p = smooth(clamp((raw - 0.04) / 0.86))
      const s = scale * lerp(0.92, 1, p)
      fit.current.style.transform = `translate3d(0,0,0) scale(${s.toFixed(4)})`
      rig.current.style.transform = `translate3d(0, ${lerp(-125, 215, p).toFixed(1)}px, 0) rotateX(${lerp(-38, -7, p).toFixed(2)}deg)`
      lid.current.style.transform = `rotateX(${lerp(LID_CLOSED, LID_OPEN, p).toFixed(2)}deg)`
      const on = clamp((p - 0.3) / 0.45)
      dark.current.style.opacity = (1 - on).toFixed(3)
      glow.current.style.opacity = (on * 0.9).toFixed(3)
      const late = clamp((raw - 0.82) / 0.14)
      cap.current.style.opacity = late.toFixed(3)
      cap.current.style.transform = `translate3d(0, ${((1 - late) * 14).toFixed(1)}px, 0)`
      if (chipBox.current) chipBox.current.style.opacity = late.toFixed(3)
    }

    const tick = () => {
      cur += (target - cur) * 0.13
      if (Math.abs(target - cur) < 0.0004) cur = target
      apply(cur)
      raf = cur === target ? 0 : requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const read = () => {
      const r = tr.getBoundingClientRect()
      const span = Math.max(1, r.height - window.innerHeight)
      // start easing in a little before the stage is pinned
      target = clamp((-r.top + window.innerHeight * 0.35) / (span + window.innerHeight * 0.35))
      kick()
    }
    const onResize = () => {
      measure()
      if (reduced) apply(1)
      else read()
      apply(cur)
    }

    measure()
    apply(cur)
    if (reduced) return undefined
    read()
    cur = target
    apply(cur)
    window.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', read)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  const screen = SCREENS[0]

  return (
    <section
      id="preview"
      ref={track}
      aria-label="m4xmudovv on a laptop"
      className="relative"
      style={{ height: reduced ? 'auto' : 'clamp(240vh, 300svh, 330vh)' }}
    >
      <div className={`lap-stage ${reduced ? 'lap-static' : ''}`}>
        <div ref={fit} className="lap-fit" role="img" aria-label="Laptop showing the m4xmudovv library, opening as you scroll">
          <div ref={rig} className="lap-rig" aria-hidden="true">
            {/* base / keyboard deck */}
            <div className="lap-base" style={{ width: W, height: D, left: -W / 2 }}>
              <div className="lap-keys" />
              <div className="lap-pad" />
              <div ref={glow} className="lap-deckglow" />
            </div>
            <div className="lap-edge" style={{ width: W, left: -W / 2, transform: `translate3d(0,0,${D}px)` }}>
              <span className="lap-notch" />
            </div>

            {/* lid */}
            <div ref={lid} className="lap-lid" style={{ width: W, height: H, left: -W / 2, top: -H }}>
              <div className="lap-face lap-screen">
                <div className="lap-display">
                  <img src={screen.src} alt="" width="1600" height="900" decoding="async" fetchPriority="high" className="h-full w-full object-cover object-top" />
                  <div ref={dark} className="lap-dark" />
                </div>
                <i className="lap-cam" />
              </div>
              <div className="lap-face lap-cover">
                <img
                  src="/logo-mark.webp"
                  alt=""
                  width="132"
                  height={Math.round(132 / LOGO_RATIO)}
                  decoding="async"
                  className="lap-logo"
                />
              </div>
            </div>
          </div>
        </div>

        <div ref={chipBox} className="pointer-events-none absolute inset-0 hidden lg:block" style={{ opacity: reduced ? 1 : 0 }} aria-hidden="true">
          {chips.map(({ Icon, label, pos }, i) => (
            <div key={label} className={`absolute ${pos}`}>
              <div
                style={{ animationDuration: `${5.5 + i * 0.7}s`, animationDelay: `${i * 0.9}s` }}
                className="float-y surface-elevated flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/90"
              >
                <Icon size={14} className="text-white/80" />
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>

        <p
          ref={cap}
          className="absolute inset-x-0 bottom-[5svh] px-5 text-center text-sm text-white/60 sm:text-base"
          style={{ opacity: reduced ? 1 : 0 }}
        >
          Browse, preview and apply live wallpapers from one clean library.
        </p>
      </div>
    </section>
  )
}
