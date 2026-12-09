import { useState, useEffect, useCallback, lazy, Suspense } from 'react'
import { MotionConfig, LazyMotion, domAnimation } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Wallpapers from './components/Wallpapers'
import Snow from './components/Snow'
import { SNOW } from './constants'
import Download from './components/Download'
import Footer from './components/Footer'
import Background from './components/Background'
const HelpModal = lazy(() => import('./components/HelpModal'))
import Releases from './components/Releases'
import { ReleaseProvider } from './release'

export default function App() {
  const [help, setHelp] = useState(false)
  const [fx, setFx] = useState(() => { try { return localStorage.getItem('m4x-fx') !== 'off' } catch { return true } })
  useEffect(() => {
    document.documentElement.classList.toggle('no-fx', !fx)
    try { localStorage.setItem('m4x-fx', fx ? 'on' : 'off') } catch { /* storage unavailable */ }
  }, [fx])
  const toggleFx = useCallback(() => setFx((v) => !v), [])
  const [helpSeen, setHelpSeen] = useState(false)
  const openHelp = useCallback(() => { setHelpSeen(true); setHelp(true) }, [])
  const closeHelp = useCallback(() => setHelp(false), [])
  return (
    <ReleaseProvider>
    <MotionConfig reducedMotion="never">
      <LazyMotion features={domAnimation}>
      <a href="#features" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      {SNOW && fx && <Snow />}
      <Background />
      <Nav onHelp={openHelp} />
      <main><Hero /><Features /><Showcase /><Wallpapers /><Releases /><Download /></main>
      <Footer onHelp={openHelp} fx={fx} onToggleFx={toggleFx} />
      {helpSeen && <Suspense fallback={null}><HelpModal open={help} onClose={closeHelp} /></Suspense>}
      </LazyMotion>
    </MotionConfig>
    </ReleaseProvider>
  )
}
