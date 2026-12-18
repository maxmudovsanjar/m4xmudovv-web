import { m } from 'motion/react'
import { ArrowRight, Heart, Monitor, Layers } from 'lucide-react'
import DownloadButton from './DownloadButton'
import AppPreview from './AppPreview'
import Tilt from './Tilt'
import { SnowCap } from './Winter'
import { SCREENS } from '../constants'
import { useRelease, versionText } from '../release'

const ease = [0.22, 1, 0.36, 1]

const chips = [
  { Icon: Heart, label: 'Favorites', pos: 'left-3 top-[24%] xl:left-[-1.5rem]', z: 50, delay: 0 },
  { Icon: Monitor, label: 'Set as Wallpaper', pos: 'right-3 top-[10%] xl:right-[-1.25rem]', z: 68, delay: 0.9 },
  { Icon: Layers, label: 'Playlists', pos: 'right-5 bottom-[-1.25rem] xl:right-[6%]', z: 44, delay: 1.8 },
]

export default function Hero() {
  const { version } = useRelease()

  return (
    <section id="home" className="relative overflow-x-clip px-5 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="mx-auto max-w-[1160px] text-center">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <a
            href="#releases"
            className="pill-btn mx-auto mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Live Wallpaper App for Windows 10 &amp; 11</span>
            {version && <span className="text-white/45">· v{version}</span>}
          </a>
        </m.div>

        <h1 className="mx-auto max-w-4xl text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.65rem]">
          <m.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease }}
            className="text-glow block"
          >
            Your Desktop.
          </m.span>
          <m.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease }}
            className="shine block pb-[0.04em]"
          >
            Your Atmosphere.
          </m.span>
        </h1>

        <m.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease }}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg"
        >
          Bring your Windows desktop to life with smooth live wallpapers. Organize your library, customize video playback, and switch scenes in seconds.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease }}
          className="mx-auto mt-9 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row"
        >
          <DownloadButton className="w-full sm:w-auto" />
          <a
            href="#showcase"
            className="pill-btn group relative inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium text-white/90 transition hover:border-white/25 hover:bg-white/[0.09] hover:text-white sm:w-auto"
          >
            Explore the App
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            <SnowCap seed="explore" h={7} inset={22} />
          </a>
        </m.div>

        <m.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.32, ease }}
          className="mt-5 text-xs font-medium tracking-wide text-white/50 sm:text-sm"
        >
          Windows 10 &amp; 11 (64-bit) · Native .NET 8 &amp; WPF · {versionText(version)}
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease }}
          className="relative mx-auto mt-12 max-w-[1160px] text-left sm:mt-16"
        >
          <Tilt max={5} deep sway>
            <div
              aria-hidden="true"
              className="surface absolute inset-x-8 -bottom-6 top-8 hidden rounded-3xl opacity-55 md:block"
              style={{ transform: 'translateZ(-48px)' }}
            />
            <AppPreview src={SCREENS[0].src} alt={SCREENS[0].alt} priority />
            {chips.map(({ Icon, label, pos, z, delay }, i) => (
              <div
                key={label}
                aria-hidden="true"
                className={`pointer-events-none absolute hidden lg:block ${pos}`}
                style={{ transform: `translateZ(${z}px)` }}
              >
                <div
                  style={{ animationDuration: `${5.5 + i * 0.7}s`, animationDelay: `${delay}s` }}
                  className="float-y surface-elevated flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/90"
                >
                  <Icon size={14} className="text-white/80" />
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </Tilt>
        </m.div>
      </div>
    </section>
  )
}
