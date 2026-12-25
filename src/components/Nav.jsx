import { useEffect, useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { Menu, X, Send, Download } from 'lucide-react'
import Logo from './Logo'
import { NAV, TELEGRAM_URL } from '../constants'
import { useRelease } from '../release'
import { SnowCap, Icicles } from './Winter'

const navLinkClass =
  'rounded-full px-3 py-1.5 text-sm text-white/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white'

export default function Nav({ onHelp }) {
  const [open, setOpen] = useState(false)
  const { downloadUrl, releaseUrl } = useRelease()
  const ctaHref = downloadUrl ?? releaseUrl
  const hasInstaller = Boolean(downloadUrl)

  const [active, setActive] = useState('')

  // A section is "current" while it crosses a thin band in the upper middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const hash = `#${e.target.id}`
          if (e.isIntersecting) setActive(hash)
          else setActive((cur) => (cur === hash ? '' : cur))
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    for (const [, href] of NAV) {
      const el = document.querySelector(href)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <nav
        aria-label="Main"
        className="nav-glass ice-edge relative mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full pl-4 pr-2 sm:pl-5"
      >
        <a href="#home" aria-label="m4xmudovv home" className="shrink-0">
          <Logo size={28} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                aria-current={active === href ? 'true' : undefined}
                className={`${navLinkClass} ${active === href ? 'bg-white/[0.09] !text-white' : ''}`}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={onHelp} className={navLinkClass}>
              Help
            </button>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Telegram channel"
            title="Telegram"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.03] text-white/75 transition duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <Send size={16} strokeWidth={1.75} />
          </a>

          <a
            href={ctaHref}
            {...(hasInstaller ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
            className="relative hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/90 sm:inline-flex"
          >
            <Download size={15} strokeWidth={2} />
            {hasInstaller ? 'Download' : 'Releases'}
            <SnowCap seed="nav-btn" h={5} inset={12} />
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-white/80 transition hover:bg-white/[0.08] hover:text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <SnowCap seed="nav" h={7} inset={44} />
        <Icicles seed="nav-ice" h={18} inset={46} hidden={open} />
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="nav-glass mx-auto mt-2 max-w-[1160px] rounded-3xl p-4 lg:hidden"
          >
            <ul className="divide-y divide-white/10">
              {NAV.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-base font-medium text-white/85 transition hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onHelp()
                  }}
                  className="block w-full py-3.5 text-left text-base font-medium text-white/85 transition hover:text-white"
                >
                  Help
                </button>
              </li>
            </ul>
            <div className="mt-3 pt-2">
              <a
                href={ctaHref}
                {...(hasInstaller ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/90"
              >
                <Download size={16} strokeWidth={2} />
                {hasInstaller ? 'Download for Windows' : 'View Releases'}
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
