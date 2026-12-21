import { Send } from 'lucide-react'
import Reveal from './Reveal'
import Heading from './Heading'
import { TELEGRAM_URL } from '../constants'
import { SnowCap } from './Winter'

// Strip pictures live in /public/wall (n01..n20). Replace the files to change them; keep ~2.4:1 crops.
const files = (from) => Array.from({ length: 10 }, (_, i) => `/wall/n${String(from + i).padStart(2, '0')}.webp`)

function Marquee({ items, reverse = false }) {
  return (
    <div className="marquee-mask overflow-hidden py-3" aria-hidden="true">
      <div className={`marquee flex w-max ${reverse ? 'marquee-rev' : ''}`}>
        {[...items, ...items].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            width="280"
            height="114"
            loading="lazy"
            decoding="async"
            className="marquee-img mr-4 h-[106px] w-[260px] shrink-0 rounded-xl border border-white/10 object-cover sm:h-[114px] sm:w-[280px] sm:rounded-2xl"
          />
        ))}
      </div>
    </div>
  )
}

export default function Wallpapers() {
  return (
    <section id="wallpapers" className="cv-auto scroll-mt-24 relative overflow-hidden py-20 sm:py-28">
      <Reveal className="mx-auto max-w-2xl px-5 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Wallpapers</p>
        <Heading className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
          Fresh wallpapers on Telegram.
        </Heading>
        <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
          New live wallpapers are shared regularly in our Telegram channel. Download what fits your setup and import it into m4xmudovv.
        </p>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn relative mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-medium text-white transition hover:border-white/25 hover:bg-white/[0.09]"
        >
          <Send size={16} strokeWidth={1.75} />
          Open Telegram channel
          <SnowCap seed="tg-cta" h={7} inset={24} />
        </a>
      </Reveal>

      <Reveal className="mt-12 space-y-1" y={16}>
        <Marquee items={files(1)} />
        <Marquee items={files(11)} reverse />
      </Reveal>
    </section>
  )
}
