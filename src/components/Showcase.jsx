import { useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Tilt from './Tilt'
import { SCREENS } from '../constants'
import { SnowCap, FrostLayer, Icicles } from './Winter'

export default function Showcase() {
  const [index, setIndex] = useState(0)
  const cur = SCREENS[index]

  // Fetch the other screens as soon as someone reaches for the tabs, so switching never flashes.
  const preload = () =>
    SCREENS.forEach((s) => {
      new Image().src = s.src
    })

  const go = (next) => setIndex((next + SCREENS.length) % SCREENS.length)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setIndex(SCREENS.length - 1)
    }
  }

  return (
    <section id="showcase" className="cv-auto scroll-mt-24 relative px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px]">
        <SectionHeader eyebrow="Inside the app" title="Focused by design." className="mb-10">
          Browse your library, preview a scene, and set it as your wallpaper in just a few clicks.
        </SectionHeader>

        <Reveal>
          <div
            role="tablist"
            aria-label="Application screens"
            onKeyDown={handleKeyDown}
            onPointerEnter={preload}
            onFocus={preload}
            className="surface mx-auto mb-8 flex w-full max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl p-1.5 sm:w-fit sm:flex-nowrap sm:rounded-full"
          >
            {SCREENS.map((s, i) => {
              const active = i === index
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? 'bg-white text-black' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              )
            })}
          </div>

          <Tilt max={3.5} className="relative mx-auto max-w-[1160px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 -z-10 rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.065), transparent)' }}
            />
            <div className="surface-elevated ice-edge relative overflow-hidden rounded-2xl p-1.5 sm:rounded-[1.5rem] sm:p-2">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl skeleton sm:rounded-[1.1rem]">
                <AnimatePresence mode="wait">
                  <m.img
                    key={cur.id}
                    src={cur.src}
                    alt={cur.alt}
                    width="1024"
                    height="576"
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="block h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <FrostLayer size={120} delay={4} />
            </div>
            <SnowCap seed="showcase-frame" h={20} inset={28} />
            <Icicles seed="showcase-ice" h={18} inset={90} />
          </Tilt>

          <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm leading-relaxed text-white/65 sm:text-left">{cur.caption}</p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous screen"
                className="pill-btn btn-lift grid h-11 w-11 place-items-center rounded-full text-white/75 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="min-w-[3rem] text-center text-xs font-medium tabular-nums text-white/50">
                {index + 1} / {SCREENS.length}
              </span>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next screen"
                className="pill-btn btn-lift grid h-11 w-11 place-items-center rounded-full text-white/75 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
