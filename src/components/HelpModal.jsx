import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence } from 'motion/react'
import { X, Send, Check } from 'lucide-react'
import { SUPPORT_EMAIL } from '../constants'
import { useRelease } from '../release'

const field =
  'w-full rounded-xl border border-white/12 bg-black/50 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-white/40'

export default function HelpModal({ open, onClose }) {
  const { version } = useRelease()
  const [state, setState] = useState('idle')
  const [v, setV] = useState({ name: '', email: '', message: '' })
  const first = useRef(null)

  useEffect(() => {
    if (!open) return
    setState('idle')
    const key = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => first.current?.focus(), 80)
    return () => {
      document.removeEventListener('keydown', key)
      document.body.style.overflow = ''
      clearTimeout(t)
    }
  }, [open, onClose])

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const subject = `m4xmudovv help request${version ? ` (v${version})` : ''}`
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `${v.message}\n\n${v.name} ${v.email}`
  )}`

  async function submit(e) {
    e.preventDefault()
    if (new FormData(e.currentTarget).get('_honey')) return
    setState('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SUPPORT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, _subject: subject, _template: 'table' }),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error('failed')
      setState('sent')
      setV({ name: '', email: '', message: '' })
    } catch {
      setState('error')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/75 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="surface-elevated w-full max-w-md rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 id="help-title" className="text-2xl font-semibold tracking-tight text-white">
                  Help &amp; Support
                </h2>
                <p className="mt-1 text-sm text-white/60">Have a question or issue? Send us a message.</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close help dialog"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {state === 'sent' ? (
              <div className="py-10 text-center">
                <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-white text-black">
                  <Check />
                </span>
                <p className="font-medium text-white">Message sent</p>
                <p className="mt-1 text-sm text-white/60">Thank you. We will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label htmlFor="help-name" className="mb-1.5 block text-xs font-medium text-white/65">
                    Name (optional)
                  </label>
                  <input
                    id="help-name"
                    ref={first}
                    className={field}
                    placeholder="Your name"
                    value={v.name}
                    onChange={set('name')}
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="help-email" className="mb-1.5 block text-xs font-medium text-white/65">
                    Email
                  </label>
                  <input
                    id="help-email"
                    className={field}
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={v.email}
                    onChange={set('email')}
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="help-message" className="mb-1.5 block text-xs font-medium text-white/65">
                    Message
                  </label>
                  <textarea
                    id="help-message"
                    className={`${field} min-h-[120px] resize-none`}
                    required
                    placeholder="Describe your question or issue…"
                    value={v.message}
                    onChange={set('message')}
                  />
                </div>

                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

                {state === 'error' && (
                  <p className="text-sm text-white/75" role="alert">
                    Could not send right now.{' '}
                    <a href={mailto} className="underline underline-offset-4 hover:text-white">
                      Send with your email app
                    </a>{' '}
                    instead.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[15px] font-semibold text-black transition hover:bg-white/90 disabled:opacity-60"
                >
                  <Send size={16} />
                  {state === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
