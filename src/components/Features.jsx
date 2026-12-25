import { Film, SlidersHorizontal, Library, Heart, FolderInput, Monitor } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Tilt from './Tilt'
import { SnowCap, FrostLayer } from './Winter'

const FROZEN = new Set([1, 5])

const items = [
  {
    Icon: Film,
    title: 'Live Video Wallpapers',
    description: 'Play smooth, looping videos as your background on Windows 10 and 11.',
  },
  {
    Icon: SlidersHorizontal,
    title: 'Playback & Fit Controls',
    description: 'Set the volume, playback speed, and screen fit from one side panel.',
  },
  {
    Icon: Library,
    title: 'Searchable Library',
    description: 'Find any wallpaper in seconds and scrub through its preview before you apply it.',
  },
  {
    Icon: Heart,
    title: 'Favorites & Playlists',
    description: 'Save the scenes you love and group them into playlists for any mood.',
  },
  {
    Icon: FolderInput,
    title: 'Easy Local Import',
    description: 'Add your own videos. Resolution, duration, and file size are detected for you.',
  },
  {
    Icon: Monitor,
    title: 'Clean Native Experience',
    description: 'A responsive Windows app built with .NET 8 and WPF, with update checks built in.',
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:py-24">
      <SectionHeader eyebrow="Features" title="Everything your desktop needs." align="left">
        Manage, preview, and play animated backgrounds in one focused app, without the clutter.
      </SectionHeader>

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
