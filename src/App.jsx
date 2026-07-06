import { useEffect, useRef, useState, createContext, useContext, lazy, Suspense, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/* ============================================================
   GSAP Global Config
   ============================================================ */
gsap.registerPlugin(ScrollTrigger)
gsap.config({ force3D: true })
ScrollTrigger.normalizeScroll(true)
ScrollTrigger.config({
  autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  limitCallbacks: true,
  syncCallbacks: false,
})
window.addEventListener('beforeunload', () => {
  ScrollTrigger.getAll().forEach((st) => st.kill())
})

/* ============================================================
   Animation + Motion Context
   ============================================================ */
export const AnimationContext = createContext({
  openingDone: false,
  reducedMotion: false,
  toggleMotion: () => {},
})
export function useAnimationReady() {
  return useContext(AnimationContext)
}

/* ============================================================
   Reduced Motion Hook
   ============================================================ */
function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    const stored = localStorage.getItem('portfolio-reduced-motion')
    if (stored !== null) return stored === 'true'
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => {
      const stored = localStorage.getItem('portfolio-reduced-motion')
      if (stored === null) setReducedMotion(e.matches)
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  const toggleMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev
      localStorage.setItem('portfolio-reduced-motion', String(next))
      return next
    })
  }, [])
  return { reducedMotion, toggleMotion }
}

/* ============================================================
   Lazy-loaded sections
   ============================================================ */
const About    = lazy(() => import('./components/About'))
const Projects = lazy(() => import('./components/Projects'))
const Skills   = lazy(() => import('./components/Skills'))
import Navbar from './components/Navbar'
import Hero   from './components/Hero'

/* ============================================================
   Light Skeleton
   ============================================================ */
function Skeleton({ height = '100vh' }) {
  return (
    <div style={{ minHeight: height, background: '#FAF8F5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '80px 40px' }}>
      <div style={shimmer(120, 12)} />
      <div style={shimmer(280, 36, 16)} />
      <div style={shimmer(200, 18, 32)} />
      <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
        <div style={shimmer(160, 200, 0, 16)} />
        <div style={shimmer(160, 200, 0, 16)} />
        <div style={shimmer(160, 200, 0, 16)} />
      </div>
    </div>
  )
}
function shimmer(w, h, mt = 0, br = 8) {
  return {
    width: w, height: h, marginTop: mt, borderRadius: br,
    background: 'linear-gradient(90deg, #F0EEEC 25%, #FAF8F5 50%, #F0EEEC 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.8s ease-in-out infinite',
  }
}

/* ============================================================
   App
   ============================================================ */
export default function App() {
  const [openingDone, setOpeningDone] = useState(false)
  const [curtainGone, setCurtainGone] = useState(false)
  const curtainRef = useRef(null)
  const { reducedMotion, toggleMotion } = useReducedMotion()

  useEffect(() => {
    document.body.classList.toggle('reduced-motion', reducedMotion)
  }, [reducedMotion])

  // Opening animation
  useEffect(() => {
    document.body.classList.add('opening')
    if (reducedMotion) {
      document.body.classList.remove('opening')
      setOpeningDone(true)
      setCurtainGone(true)
      ScrollTrigger.refresh()
      return
    }
    const tl = gsap.timeline({
      onComplete: () => {
        setOpeningDone(true)
        document.body.classList.remove('opening')
        requestAnimationFrame(() => ScrollTrigger.refresh())
      },
    })
    tl.to(curtainRef.current, {
      scaleY: 0, duration: 1.3, ease: 'power4.inOut',
      transformOrigin: 'top center', force3D: true,
    })
    tl.to({}, { duration: 0.1 })
    tl.call(() => setCurtainGone(true))
    tl.to({}, { duration: 1.8 })
    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [reducedMotion])

  // Inject shimmer keyframes
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = '@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }'
    document.head.appendChild(style)
    return () => document.head.removeChild(style)
  }, [])

  return (
    <AnimationContext.Provider value={{ openingDone, reducedMotion, toggleMotion }}>
      <div className="bg-grid min-h-screen" style={{ background: 'linear-gradient(180deg, #FAF8F5 0%, #F5F3F0 40%, #F3F2F7 100%)' }}>
        {!reducedMotion && (
          <div ref={curtainRef} className="curtain-overlay" style={{ transformOrigin: 'top center' }} />
        )}
        <Navbar openingDone={openingDone} />
        <main>
          <Hero curtainGone={curtainGone || reducedMotion} />
          <Suspense fallback={<Skeleton />}><About openingDone={openingDone} /></Suspense>
          <Suspense fallback={<Skeleton />}><Projects openingDone={openingDone} /></Suspense>
          <Suspense fallback={<Skeleton />}><Skills openingDone={openingDone} /></Suspense>
        </main>

        {/* Motion toggle FAB */}
        <button
          onClick={toggleMotion}
          title={reducedMotion ? '开启动效' : '关闭动效'}
          className="fixed bottom-6 right-6 z-[100] w-10 h-10 rounded-full border transition-all duration-300 flex items-center justify-center text-sm"
          style={{
            background: reducedMotion ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.8)',
            borderColor: reducedMotion ? 'rgba(59,130,246,0.3)' : 'rgba(0,0,0,0.08)',
            color: reducedMotion ? '#3B82F6' : '#94A3B8',
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          }}
        >
          {reducedMotion ? '⏻' : '✦'}
        </button>
      </div>
    </AnimationContext.Provider>
  )
}
