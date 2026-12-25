import { Send } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import { TELEGRAM_URL } from '../constants'
import { SnowCap } from './Winter'

const files = (prefix) => Array.from({ length: 10 }, (_, i) => `/wall/${prefix}${String(i + 1).padStart(2, '0')}.webp`)

// Pointer position tilts the hovered card; CSS handles the growth and the neighbours.
const still = window.matchMedia('(prefers-reduced-motion: reduce)')

function reset(card) {
  for (const v of ['--rx', '--ry', '--gx', '--gy']) card.style.removeProperty(v)
}

function tilt(e) {
  if (e.pointerType !== 'mouse' || still.matches) return
  const item = e.target.closest('.wp')
  if (!item) return
  const r = item.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
  const y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))
  const card = item.firstElementChild
  card.style.setProperty('--rx', `${((0.5 - y) * 12).toFixed(1)}deg`)
  card.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(1)}deg`)
  card.style.setProperty('--gx', `${(x * 100).toFixed(0)}%`)
  card.style.setProperty('--gy', `${(y * 100).toFixed(0)}%`)
}

function untilt(e) {
  const item = e.target.closest('.wp')
  if (item && !item.contains(e.relatedTarget)) reset(item.firstElementChild)
}

function Marquee({ items, reverse = false }) {
  return (
    <div className="marquee-mask overflow-hidden py-4" aria-hidden="true" onPointerMove={tilt} onPointerOut={untilt}>
      <div className={`marquee flex w-max ${reverse ? 'marquee-rev' : ''}`}>
        {[...items, ...items].map((src, i) => (
          <div key={i} className="wp">
            <div className="wp-card">
              <img
                src={src}
                alt=""
                width="280"
                height="114"
                loading="lazy"
                decoding="async"
                className="block h-[106px] w-[260px] object-cover sm:h-[114px] sm:w-[280px]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Wallpapers() {
  return (
    <section id="wallpapers" className="cv-auto scroll-mt-24 relative overflow-hidden py-16 sm:py-24">
      <SectionHeader eyebrow="Wallpapers" title="Fresh scenes, shared on Telegram." className="px-5">
        New live wallpapers are posted to our Telegram channel regularly. Pick the ones you like and import them into
        m4xmudovv.
      </SectionHeader>
      <Reveal className="flex justify-center px-5">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn btn-lift relative mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-medium text-white transition hover:border-white/25 hover:bg-white/[0.09]"
        >
          <Send size={16} strokeWidth={1.75} />
          Open Telegram channel
          <SnowCap seed="tg-cta" h={7} inset={24} />
        </a>
      </Reveal>

      <Reveal className="mt-10" y={16}>
        <Marquee items={files('a')} />
        <Marquee items={files('b')} reverse />
      </Reveal>
    </section>
  )
}
