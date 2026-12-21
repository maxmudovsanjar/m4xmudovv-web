import { Film, SlidersHorizontal, Library, Heart, FolderInput, Monitor } from 'lucide-react'
import Reveal from './Reveal'
import Heading from './Heading'
import Tilt from './Tilt'
import { SnowCap, FrostLayer } from './Winter'

const FROZEN = new Set([1, 5])

const items = [
  {
    Icon: Film,
    title: 'Live Video Wallpapers',
    description: 'Run smooth, looping video backgrounds directly on your Windows 10 & 11 desktop.',
  },
  {
    Icon: SlidersHorizontal,
    title: 'Playback & Fit Controls',
    description: 'Adjust volume, playback speed, and screen fit mode right from the wallpaper inspector.',
  },
  {
    Icon: Library,
    title: 'Searchable Library',
    description: 'Find any live wallpaper quickly and preview playback with timeline scrubbing before applying.',
  },
  {
    Icon: Heart,
    title: 'Favorites & Playlists',
    description: 'Bookmark your favorite scenes and group live wallpapers into custom playlists.',
  },
  {
    Icon: FolderInput,
    title: 'One-Click Local Import',
    description: 'Import your own video files with automatic resolution, duration, and file-size details.',
  },
  {
    Icon: Monitor,
    title: 'Clean Native Experience',
    description: 'Built on .NET 8 and WPF for a responsive interface with built-in update checks.',
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-20 sm:py-28">
      <Reveal className="max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Features</p>
        <Heading className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
          Built for live wallpapers.
        </Heading>
        <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
          Everything you need to manage, preview, and run animated desktop backgrounds without unnecessary bloat.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ Icon, title, description }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.05} y={14} className="h-full">
            <Tilt max={4} className="h-full">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
                  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
                }}
                className={`surface group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 transition-[border-color,box-shadow] duration-200 hover:border-white/22 hover:shadow-[0_24px_60px_-24px_rgba(255,255,255,0.12)] ${FROZEN.has(i) ? 'ice-edge' : ''}`}
              >
                {FROZEN.has(i) && <FrostLayer delay={i * 1.7} size={110} />}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(280px circle at var(--x,50%) var(--y,50%), rgba(255,255,255,0.075), transparent 65%)',
                  }}
                />
                <span className="relative mb-6 grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.05] text-white/90 transition-colors duration-200 group-hover:border-white/25 group-hover:bg-white/[0.08]">
                  <Icon size={20} strokeWidth={1.65} />
                </span>
                <h3 className="relative text-[17px] font-semibold tracking-[-0.01em] text-white">{title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-white/65">{description}</p>
              </div>
              <SnowCap seed={`feat-${i}`} h={9 + ((i * 5) % 7)} inset={12} />
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
