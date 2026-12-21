import { Github } from 'lucide-react'
import Reveal from './Reveal'
import Heading from './Heading'
import Tilt from './Tilt'
import DownloadButton from './DownloadButton'
import { REPO_URL, LOGO_RATIO } from '../constants'
import { useRelease, versionText } from '../release'
import { SnowCap, FrostLayer, Icicles } from './Winter'

export default function Download() {
  const { version, status } = useRelease()

  return (
    <section id="download" className="cv-auto scroll-mt-24 px-5 py-16 sm:py-24">
      <Reveal className="relative mx-auto max-w-[1160px]">
        <div className="surface-elevated ice-edge relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-24">
        <FrostLayer size={170} delay={3} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2"
          style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.11), transparent)' }}
        />

        <Tilt max={14} sway className="relative mx-auto mb-8 w-40 sm:w-48">
          <img
            src="/logo-mark.webp"
            width="192"
            height={Math.round(192 / LOGO_RATIO)}
            alt="m4xmudovv logo"
            className="float-y mx-auto drop-shadow-[0_14px_40px_rgba(255,255,255,0.24)]"
          />
        </Tilt>

        <Heading className="relative text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
          Make your desktop yours.
        </Heading>
        <p className="relative mx-auto mt-4 max-w-md text-base leading-relaxed text-white/65">
          Free Windows installer. Quick setup, clean interface, and full control over your live wallpapers.
        </p>

        <div className="relative mx-auto mt-9 flex max-w-sm flex-col items-center gap-4">
          <DownloadButton className="w-full" />
          {status === 'missing' && (
            <p role="alert" className="text-sm text-white/70">
              The Windows installer isn’t attached to the latest release yet.
            </p>
          )}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
          >
            <Github size={16} />
            View source on GitHub
          </a>
        </div>

        <p className="relative mt-8 text-xs font-medium tracking-wide text-white/50">
          {versionText(version)} · Windows 10 &amp; 11 (64-bit)
        </p>
        </div>
        <SnowCap seed="download-card" h={24} inset={34} />
        <Icicles seed="download-ice" h={34} inset={60} />
      </Reveal>
    </section>
  )
}
