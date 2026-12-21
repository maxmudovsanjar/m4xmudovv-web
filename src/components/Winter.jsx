import { useEffect, useId, useMemo, useRef, useState } from 'react'

// Winter decor: snow piles, icicles, frost and a footer drift. Pure inline SVG + CSS transforms (compositor-only).
// Every shape is generated from a seed, so each pile/icicle row is unique but stable between renders.

const W = 1000
const f = (n) => Math.round(n * 10) / 10
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))

function rng(seed) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Catmull-Rom -> cubic bezier through points, returns the segments after the first point.
function curve(pts) {
  let d = ''
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(
      p2[1] - (p3[1] - p1[1]) / 6
    )} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}

// Uneven, soft pile profile. H = svg height, base is the bottom edge; ends taper to zero unless taper=false.
function pile(seed, H, { overlap = 4, freq = 1, taper = true, n = 44 } = {}) {
  const r = rng(seed)
  const k = [(1 + r() * 2) * freq, (3 + r() * 3) * freq, (7 + r() * 5) * freq]
  const ph = k.map(() => r() * 6.283)
  const top = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const env = taper ? Math.pow(Math.sin(Math.PI * t), 0.65) : 1
    let v = 0.5
    v += 0.25 * Math.sin(6.283 * k[0] * t + ph[0])
    v += 0.15 * Math.sin(6.283 * k[1] * t + ph[1])
    v += 0.1 * Math.sin(6.283 * k[2] * t + ph[2])
    v = clamp(v * 0.85 + (r() - 0.5) * 0.14, 0.28, 1)
    top.push([t * W, H - (H - overlap) * v * env])
  }
  if (taper) {
    top[0][1] = H
    top[n][1] = H
  }
  const low = []
  for (let i = 0; i <= 14; i++) {
    const t = i / 14
    low.push([W - t * W, i === 0 || i === 14 ? H : H - r() * overlap * 0.8])
  }
  const rim = `M${f(top[0][0])} ${f(top[0][1])}${curve(top)}`
  return { fill: `${rim}L${W} ${H}${curve(low)}Z`, rim }
}

function iciclePaths(seed, H) {
  const r = rng(seed)
  let x = 10
  let body = ''
  let hi = ''
  while (x < W - 18) {
    const w = 9 + r() * 15
    const t = x / W
    const env = Math.pow(Math.sin(Math.PI * clamp(t)), 0.5)
    const long = r() < 0.26
    const len = H * (long ? 0.72 + r() * 0.28 : 0.16 + r() * 0.38) * (0.4 + 0.6 * env)
    const tip = x + w / 2 + (r() - 0.5) * 5
    body += `M${f(x)} 0Q${f(x + w * 0.2)} ${f(len * 0.6)} ${f(tip)} ${f(len)}Q${f(x + w * 0.8)} ${f(len * 0.6)} ${f(x + w)} 0Z`
    hi += `M${f(x + w * 0.3)} 0L${f(tip - 0.6)} ${f(len * 0.82)}`
    x += w + 5 + r() * 30
  }
  return { body, hi }
}

// One shared observer: a decoration "grows" the first time it scrolls into view.
let io
const cbs = new WeakMap()
function watch(el, cb) {
  if (!el) return undefined
  if (typeof IntersectionObserver === 'undefined') {
    cb()
    return undefined
  }
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        cbs.get(e.target)?.()
        cbs.delete(e.target)
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  )
  cbs.set(el, cb)
  io.observe(el)
  return () => {
    cbs.delete(el)
    io.unobserve(el)
  }
}

function useGrow() {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => watch(ref.current, () => setOn(true)), [])
  return [ref, on]
}

const uid = (s) => s.replace(/[^a-zA-Z0-9]/g, '')

// Snow pile resting on the top edge of an element. Parent must be position: relative.
export function SnowCap({ seed, h: base = 14, inset = 14, className = '' }) {
  const h = base * 1.5
  const [ref, on] = useGrow()
  const id = uid(useId())
  const back = useMemo(() => pile(`${seed}-b`, Math.round(h * 1.3) + 4), [seed, h])
  const front = useMemo(() => pile(`${seed}-f`, Math.round(h * 0.85) + 4), [seed, h])
  const hb = Math.round(h * 1.3) + 4
  const hf = Math.round(h * 0.85) + 4

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`wt wt-cap ${on ? 'on' : ''} ${className}`}
      style={{ left: inset, right: inset, top: -(hb - 4), height: hb }}
    >
      <svg viewBox={`0 0 ${W} ${hb}`} preserveAspectRatio="none" width="100%" height={hb} className="wt-back">
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dfe8f4" stopOpacity=".78" />
            <stop offset="1" stopColor="#8fa3bd" stopOpacity=".7" />
          </linearGradient>
        </defs>
        <path d={back.fill} fill={`url(#${id}b)`} />
      </svg>
      <svg viewBox={`0 0 ${W} ${hf}`} preserveAspectRatio="none" width="100%" height={hf} className="wt-front">
        <defs>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".98" />
            <stop offset=".65" stopColor="#eef3fa" stopOpacity=".96" />
            <stop offset="1" stopColor="#b9c8dc" stopOpacity=".92" />
          </linearGradient>
        </defs>
        <path d={front.fill} fill={`url(#${id}f)`} />
        <path d={front.rim} fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}

// Icicles hanging from the bottom edge of an element. Parent must be position: relative.
export function Icicles({ seed, h = 26, inset = 24, hidden = false, className = '' }) {
  const [ref, on] = useGrow()
  const id = uid(useId())
  const p = useMemo(() => iciclePaths(seed, h), [seed, h])

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`wt wt-ice ${on && !hidden ? 'on' : ''} ${className}`}
      style={{ left: inset, right: inset, top: 'calc(100% - 1px)', height: h }}
    >
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" width="100%" height={h}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe6ff" stopOpacity=".5" />
            <stop offset=".65" stopColor="#e6f3ff" stopOpacity=".42" />
            <stop offset="1" stopColor="#ffffff" stopOpacity=".85" />
          </linearGradient>
        </defs>
        <path d={p.body} fill={`url(#${id})`} stroke="#e8f4ff" strokeOpacity=".35" strokeWidth=".8" vectorEffect="non-scaling-stroke" />
        <path d={p.hi} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth=".9" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}

// Frost in the corners plus a slow ice shine. Place as a child of a card; it inherits the card's rounding.
export function FrostLayer({ delay = 0, shine = true, size = 130 }) {
  return (
    <span aria-hidden="true" className="wt-frost" style={{ '--fs': `${size}px` }}>
      {shine && <i style={{ animationDelay: `${delay}s` }} />}
    </span>
  )
}

// Big uneven drift along the very bottom of the page. Parent must be position: relative.
export function SnowDrift({ seed = 'drift' }) {
  const [ref, on] = useGrow()
  const id = uid(useId())
  const layers = useMemo(
    () => [
      pile(`${seed}1`, 150, { overlap: 0, freq: 0.5, taper: false, n: 36 }),
      pile(`${seed}2`, 120, { overlap: 0, freq: 0.7, taper: false, n: 40 }),
      pile(`${seed}3`, 84, { overlap: 0, freq: 0.9, taper: false, n: 44 }),
    ],
    [seed]
  )
  const hs = [150, 120, 84]
  const fills = [
    ['#c9d6e8', '#8697b0', 0.32],
    ['#e6eef8', '#a9b9cf', 0.7],
    ['#ffffff', '#b4c3d8', 0.96],
  ]

  return (
    <span ref={ref} aria-hidden="true" className={`wt wt-drift ${on ? 'on' : ''}`}>
      {layers.map((l, i) => (
        <svg key={i} viewBox={`0 0 ${W} ${hs[i]}`} preserveAspectRatio="none" style={{ height: `${hs[i] / 1.5}%` }}>
          <defs>
            <linearGradient id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={fills[i][0]} stopOpacity={fills[i][2]} />
              <stop offset="1" stopColor={fills[i][1]} stopOpacity={fills[i][2]} />
            </linearGradient>
          </defs>
          <path d={l.fill} fill={`url(#${id}${i})`} />
          {i === 2 && (
            <path d={l.rim} fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
      ))}
    </span>
  )
}
