import { useEffect, useState } from 'react'
import { BG_VIDEO } from '../constants'

// Video plays only on wide screens, without reduced-motion or data-saver, and starts after the page has loaded.
function useCanPlay() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setOk(wide.matches && !calm.matches && !navigator.connection?.saveData)
    update(); wide.addEventListener('change', update); calm.addEventListener('change', update)
    return () => { wide.removeEventListener('change', update); calm.removeEventListener('change', update) }
  }, [])
  return ok
}

const blob = 'radial-gradient(closest-side, rgba(255,255,255,.07), transparent)'

export default function Background() {
  const play = useCanPlay()
  const [late, setLate] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let t
    const go = () => { t = setTimeout(() => setLate(true), 1200) }
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true })
    return () => { clearTimeout(t); window.removeEventListener('load', go) }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      {BG_VIDEO && <img src={BG_VIDEO.poster} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-50" />}
      {BG_VIDEO && play && late && (
        <video autoPlay muted loop playsInline disablePictureInPicture preload="metadata" onCanPlay={() => setReady(true)} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? 'opacity-60' : 'opacity-0'}`}>
          <source src={BG_VIDEO.webm} type="video/webm" /><source src={BG_VIDEO.mp4} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"><div className="grain grid-move absolute -inset-[280px]" /></div>
      <div className="drift absolute -left-40 -top-20 h-[40rem] w-[40rem]" style={{ background: blob }} />
      <div className="drift drift-b absolute -right-40 top-1/3 h-[36rem] w-[36rem]" style={{ background: blob }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
    </div>
  )
}
