import { m } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import DownloadButton from './DownloadButton'
import AppPreview from './AppPreview'
import { SCREENS } from '../constants'
import { useRelease, versionText } from '../release'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { version } = useRelease()

  return (
    <section id="home" className="relative px-5 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="mx-auto max-w-[1160px] text-center">
        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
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

        <m.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease }}
          className="mx-auto max-w-4xl text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]"
        >
          Your Desktop.{' '}
          <span className="text-white/75">Your Atmosphere.</span>
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg"
        >
          Bring your Windows desktop to life with smooth live wallpapers. Organize your library, customize video playback, and switch scenes in seconds.
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease }}
          className="mx-auto mt-9 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row"
        >
          <DownloadButton className="w-full sm:w-auto" />
          <a
            href="#showcase"
            className="pill-btn group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium text-white/90 transition hover:border-white/25 hover:bg-white/[0.09] hover:text-white sm:w-auto"
          >
            Explore the App
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </m.div>

        <m.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.24, ease }}
          className="mt-5 text-xs font-medium tracking-wide text-white/50 sm:text-sm"
        >
          Windows 10 &amp; 11 (64-bit) · Native .NET 8 &amp; WPF · {versionText(version)}
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease }}
          className="mt-12 text-left sm:mt-16"
        >
          <AppPreview src={SCREENS[0].src} alt={SCREENS[0].alt} priority />
        </m.div>
      </div>
    </section>
  )
}
