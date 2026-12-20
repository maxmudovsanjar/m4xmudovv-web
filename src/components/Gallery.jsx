import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { m, AnimatePresence } from 'motion/react'
import { Play, X, ChevronLeft, ChevronRight, Send } from 'lucide-react'
import { GALLERY, GALLERY_TABS } from '../gallery'
import { TELEGRAM_URL } from '../constants'

const labelOf = (type) => GALLERY_TABS.find((t) => t.id === type)?.label ?? ''

function Preview({ items, index, onClose, onStep }) {
  const item = items[index]
  const closeRef = useRef(null)

  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onStep(1)
      else if (e.key === 'ArrowLeft') onStep(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  return createPortal(
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} preview`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <m.div
        className="surface-elevated relative w-full max-w-4xl rounded-2xl p-2 sm:rounded-3xl sm:p-3"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black sm:rounded-2xl">
          <img key={item.id} src={item.full ?? item.src} alt={item.alt} className="h-full w-full object-contain" />
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous wallpaper"
            className="pill-btn absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-white/85 transition hover:bg-white/[0.12] sm:left-3"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next wallpaper"
            className="pill-btn absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-white/85 transition hover:bg-white/[0.12] sm:right-3"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="flex flex-col gap-3 px-2 pb-1 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-3">
          <div>
            <p className="text-base font-semibold text-white">{item.title}</p>
            <p className="mt-0.5 text-xs text-white/55">
              {labelOf(item.type)} · {index + 1} / {items.length}
            </p>
          </div>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.09]"
          >
            <Send size={15} strokeWidth={1.75} />
            Get it on Telegram
          </a>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="pill-btn absolute -top-3 right-2 grid h-10 w-10 place-items-center rounded-full bg-[#0c0e13] text-white/85 transition hover:text-white sm:-right-3"
        >
          <X size={18} />
        </button>
      </m.div>
    </m.div>,
    document.body
  )
}

export default function Gallery() {
  const [tab, setTab] = useState(GALLERY_TABS[0].id)
  const [open, setOpen] = useState(null)
  const items = GALLERY[tab]

  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  const close = useCallback(() => setOpen(null), [])

  const onTabKey = (e) => {
    const i = GALLERY_TABS.findIndex((t) => t.id === tab)
    const go = (n) => {
      e.preventDefault()
      const next = GALLERY_TABS[(n + GALLERY_TABS.length) % GALLERY_TABS.length]
      setTab(next.id)
      requestAnimationFrame(() => document.getElementById(`gal-tab-${next.id}`)?.focus())
    }
    if (e.key === 'ArrowRight') go(i + 1)
    else if (e.key === 'ArrowLeft') go(i - 1)
  }

  return (
    <div className="mx-auto mt-14 max-w-[1160px] px-5">
      <div
        role="tablist"
        aria-label="Wallpaper categories"
        onKeyDown={onTabKey}
        className="surface mx-auto mb-8 flex w-fit max-w-full items-center gap-1 rounded-full p-1.5"
      >
        {GALLERY_TABS.map((t) => {
          const active = t.id === tab
          return (
            <button
              key={t.id}
              id={`gal-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="gal-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                active ? 'bg-white text-black' : 'text-white/65 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div
        id="gal-panel"
        role="tabpanel"
        aria-labelledby={`gal-tab-${tab}`}
        key={tab}
        className="gal-grid grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Preview ${it.title}`}
            className="gal-card group relative block aspect-video w-full rounded-2xl text-left"
          >
            <span className="gal-shadow" aria-hidden="true" />
            <span className="gal-frame relative block h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0c10]">
              <img
                src={it.src}
                alt={it.alt}
                width="960"
                height="540"
                loading="lazy"
                decoding="async"
                className="gal-img block h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3.5 pt-10">
                <span className="block text-sm font-medium text-white">{it.title}</span>
              </span>
              {tab === 'video' && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/55 text-white"
                >
                  <Play size={13} fill="currentColor" />
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>{open !== null && <Preview key="preview" items={items} index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  )
}
