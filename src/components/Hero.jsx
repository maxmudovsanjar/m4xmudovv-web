import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import DownloadButton from './DownloadButton'
import { SnowCap } from './Winter'
import { useRelease, versionText } from '../release'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { version } = useRelease()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -28])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0])
  const lineScale = useTransform(scrollYProgress, [0, 0.45], [0.35, 1])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[78vh] flex-col justify-center overflow-x-clip px-5 pb-16 pt-32 sm:min-h-[82vh] sm:pb-24 sm:pt-40"
    >
      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-[1160px] text-center will-change-transform"
      >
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

        <h1 className="mx-auto max-w-4xl text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.85rem]">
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
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg"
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
          className="mt-6 text-xs font-medium tracking-wide text-white/50 sm:text-sm"
        >
          Windows 10 &amp; 11 (64-bit) · Native .NET 8 &amp; WPF · {versionText(version)}
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease }}
          style={{ opacity: cueOpacity }}
          className="mt-14 flex flex-col items-center sm:mt-16"
        >
          <a
            href="#features"
            aria-label="Scroll to features"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-white/45 transition-colors hover:text-white/80"
          >
            <span>Scroll to explore</span>
            <span className="h-6 w-px bg-gradient-to-b from-white/40 to-transparent transition-all duration-300 group-hover:h-8 group-hover:from-white/75" />
            <ChevronDown size={15} className="text-white/55 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </m.div>
      </m.div>

      <m.div
        aria-hidden="true"
        style={{ scaleX: lineScale }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
        className="pointer-events-none mx-auto mt-12 h-px w-full max-w-[920px] origin-center bg-gradient-to-r from-transparent via-sky-200/30 to-transparent"
      />
    </section>
  )
}
