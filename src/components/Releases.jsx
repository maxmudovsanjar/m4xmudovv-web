import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { useRelease } from '../release'
import { SnowCap, FrostLayer, Icicles } from './Winter'

const fmt = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''

export default function Releases() {
  const { status, version, publishedAt, releaseUrl, history } = useRelease()

  return (
    <section id="releases" className="cv-auto scroll-mt-24 mx-auto max-w-[1160px] px-5 py-16 sm:py-24">
      <Reveal className="surface ice-edge relative rounded-3xl p-7 sm:p-11">
        <FrostLayer size={140} delay={6} />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Latest release</p>
            <h2
              className="text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums sm:text-6xl"
              aria-live="polite"
            >
              {version ? `v${version}` : '—'}
            </h2>
            <p className="mt-3 text-sm text-white/65 sm:text-base">
              {publishedAt
                ? `Published ${fmt(publishedAt)}`
                : status === 'fallback'
                  ? 'Release details are temporarily unavailable.'
                  : 'Checking GitHub releases…'}
            </p>
          </div>
          <a
            href={releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.09]"
          >
            {status === 'fallback' ? 'View releases on GitHub' : 'Release notes'}
            <ArrowUpRight size={16} />
          </a>
        </div>

        {history.length > 0 && (
          <div className="mt-9 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Major releases</p>
            <ul className="divide-y divide-white/[0.08]">
              {history.map((h) => (
                <li key={h.version}>
                  <a
                    href={h.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3 text-sm text-white/75 transition hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-medium tabular-nums">v{h.version}</span>
                      {h.label && <span className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/50">{h.label}</span>}
                    </span>
                    <span className="flex items-center gap-2 text-white/55 transition group-hover:text-white/80">
                      <span>{fmt(h.publishedAt)}</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <SnowCap seed="releases" h={15} inset={30} />
        <Icicles seed="releases-ice" h={20} inset={80} />
      </Reveal>
    </section>
  )
}
