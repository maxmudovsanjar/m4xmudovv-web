import { useEffect, useState } from 'react'
import { BG_VIDEO } from '../constants'

// Background video plays only on wide screens, without data-saver or reduced-motion, after initial load.
function useCanPlay() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setOk(wide.matches && !motion.matches && !navigator.connection?.saveData)
    update()
    wide.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      wide.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [])
  return ok
}

const blob = 'radial-gradient(closest-side, rgba(255,255,255,.06), transparent)'

export default function Background({ fx = true }) {
  const play = useCanPlay()
  const [late, setLate] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let t
    const go = () => {
      t = setTimeout(() => setLate(true), 1000)
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('load', go)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050608]">
      {BG_VIDEO && (
        <img
          src={BG_VIDEO.poster}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-32"
        />
      )}
      {BG_VIDEO && fx && play && late && (
        <video
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="metadata"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            ready ? 'opacity-38' : 'opacity-0'
          }`}
        >
          <source src={BG_VIDEO.webm} type="video/webm" />
          <source src={BG_VIDEO.mp4} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]">
        <div className="grain grid-move absolute -inset-[280px]" />
      </div>
      <div className="drift absolute -left-40 -top-24 h-[38rem] w-[38rem]" style={{ background: blob }} />
      <div className="drift drift-b absolute -right-40 top-1/3 h-[34rem] w-[34rem]" style={{ background: blob }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/80 via-[#050608]/45 to-[#050608]" />
    </div>
  )
}
