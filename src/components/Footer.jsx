import Logo from './Logo'
import { NAV, REPO_URL, TELEGRAM_URL } from '../constants'
import { useRelease, versionText } from '../release'
import { SnowDrift } from './Winter'

export default function Footer({ onHelp, fx, onToggleFx }) {
  const { version } = useRelease()

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 pb-32 pt-12 sm:pb-36">
      <div className="relative z-10 mx-auto flex max-w-[1160px] flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <a href="#home" aria-label="m4xmudovv home">
              <Logo size={24} />
            </a>
            <p className="mt-2 text-xs text-white/50">Live wallpapers for Windows 10 &amp; 11.</p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-white/60">
            {NAV.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="inline-block py-1.5 transition hover:text-white">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" onClick={onHelp} className="inline-block py-1.5 transition hover:text-white">
                Help
              </button>
            </li>
            <li>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 transition hover:text-white">
                Telegram
              </a>
            </li>
            <li>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 transition hover:text-white">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} m4xmudovv · {versionText(version)}
          </p>
          <button
            type="button"
            onClick={onToggleFx}
            aria-pressed={fx}
            className="pill-btn rounded-full px-3.5 py-1.5 text-xs font-medium text-white/70 transition hover:border-white/25 hover:text-white"
          >
            Ambient effects: {fx ? 'On' : 'Off'}
          </button>
        </div>
      </div>
      <SnowDrift />
    </footer>
  )
}
