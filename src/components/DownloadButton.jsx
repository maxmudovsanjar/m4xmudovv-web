import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { Download, Check, AlertCircle } from 'lucide-react'
import { useRelease } from '../release'
import { SnowCap } from './Winter'

export default function DownloadButton({ className = '' }) {
  const [state, setState] = useState('idle')
  const timers = useRef([])
  const { downloadUrl, releaseUrl, status } = useRelease()

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout)
    }
  }, [])

  const start = () => {
    timers.current.forEach(clearTimeout)
    setState('busy')
    timers.current = [
      setTimeout(() => setState('done'), 1400),
      setTimeout(() => setState('idle'), 4200),
    ]
  }

  const label = {
    idle: 'Download for Windows',
    busy: 'Starting download…',
    done: 'Download started',
  }[state]

  if (status === 'missing') {
    return (
      <a
        href={releaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`pill-btn inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-medium text-white/85 transition hover:border-white/25 hover:bg-white/[0.08] ${className}`}
      >
        <AlertCircle size={18} />
        Installer unavailable · View release
      </a>
    )
  }

  return (
    <m.a
      href={downloadUrl ?? releaseUrl}
      {...(downloadUrl ? { download: true, onClick: start } : { target: '_blank', rel: 'noopener noreferrer' })}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-black shadow-[0_10px_34px_-8px_rgba(255,255,255,0.4)] transition-colors duration-200 hover:bg-white/92 ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span
          className="absolute bottom-0 left-0 h-[3px] bg-black/75"
          style={{
            width: state === 'busy' ? '100%' : 0,
            transition: state === 'busy' ? 'width 1.4s linear' : 'none',
          }}
        />
      </span>
      <SnowCap seed={`dl-${className.length}`} h={8} inset={20} />
      <span className="relative flex h-5 w-5 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={state === 'done' ? 'c' : 'd'}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
          >
            {state === 'done' ? <Check size={18} strokeWidth={2.2} /> : <Download size={18} strokeWidth={2} />}
          </m.span>
        </AnimatePresence>
      </span>
      <span className="relative" aria-live="polite">
        {label}
      </span>
    </m.a>
  )
}
