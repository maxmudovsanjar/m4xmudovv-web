import { useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import Heading from './Heading'
import Tilt from './Tilt'
import { SCREENS } from '../constants'

export default function Showcase() {
  const [index, setIndex] = useState(0)
  const cur = SCREENS[index]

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
    <section id="showcase" className="cv-auto scroll-mt-24 relative px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px]">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Inside the app</p>
          <Heading className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            Focused by design.
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
            Browse your library, preview playback, and apply a live wallpaper in a few clicks.
          </p>
        </Reveal>

        <Reveal>
          <div
            role="tablist"
            aria-label="Application screens"
            onKeyDown={handleKeyDown}
            className="surface mx-auto mb-8 flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 sm:w-fit"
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
            <div className="surface-elevated relative overflow-hidden rounded-2xl p-1.5 sm:rounded-[1.5rem] sm:p-2">
              <div className="relative overflow-x-auto rounded-xl bg-[#090b0f] [-ms-overflow-style:none] [scrollbar-width:none] sm:overflow-hidden sm:rounded-[1.1rem] [&::-webkit-scrollbar]:hidden">
                <div className="relative aspect-video w-full min-w-[800px] sm:min-w-0">
                <AnimatePresence mode="wait">
                  <m.img
                    key={cur.id}
                    src={cur.src}
                    alt={cur.alt}
                    width="1600"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="block h-full w-full object-cover"
                  />
                </AnimatePresence>
                </div>
              </div>
            </div>
          </Tilt>
          <p className="mt-3 text-center text-xs text-white/40 sm:hidden">Swipe sideways to see the full screen</p>

          <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm leading-relaxed text-white/65 sm:text-left">{cur.caption}</p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous screen"
                className="pill-btn grid h-9 w-9 place-items-center rounded-full text-white/75 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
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
                className="pill-btn grid h-9 w-9 place-items-center rounded-full text-white/75 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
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
