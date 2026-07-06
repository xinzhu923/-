import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { useAnimationReady } from '../App'

const navLinks = [
  { label: '作品', href: '#projects' },
  { label: '关于', href: '#about' },
  { label: '能力', href: '#skills' },
]

export default function Navbar({ openingDone }) {
  const { reducedMotion } = useAnimationReady()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)
  const tickingRef = useRef(false)
  const heroHeightRef = useRef(0)

  const updateHeroHeight = useCallback(() => { heroHeightRef.current = window.innerHeight - 80 }, [])
  const handleScroll = useCallback(() => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => { setScrolled(window.scrollY > heroHeightRef.current); tickingRef.current = false })
      tickingRef.current = true
    }
  }, [])

  useEffect(() => {
    updateHeroHeight()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateHeroHeight, { passive: true })
    return () => { window.removeEventListener('scroll', handleScroll); window.removeEventListener('resize', updateHeroHeight) }
  }, [handleScroll, updateHeroHeight])

  useEffect(() => {
    if (!openingDone || !navRef.current) return
    if (reducedMotion) { navRef.current.style.opacity = '1'; return }
    gsap.fromTo(navRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', force3D: true, delay: 0.1 })
  }, [openingDone, reducedMotion])

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50"
      style={{
        opacity: openingDone ? undefined : 0,
        background: scrolled ? 'rgba(250,248,245,0.78)' : 'transparent',
        backdropFilter: scrolled ? 'saturate(180%) blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'saturate(180%) blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.04)' : '1px solid transparent',
        padding: scrolled ? '14px 0' : '24px 0',
        transition: 'background 0.6s cubic-bezier(0.22, 1, 0.36, 1), backdrop-filter 0.6s cubic-bezier(0.22, 1, 0.36, 1), border-bottom 0.6s cubic-bezier(0.22, 1, 0.36, 1), padding 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      }}>
      <div className="container-site flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-heading)' }}>
          <span style={{ background: 'var(--gradient-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>✦</span> Portfolio
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(l => <a key={l.href} href={l.href} className="hover-line text-sm font-medium tracking-wide">{l.label}</a>)}
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="菜单"
          style={{ color: 'var(--text-body)' }}>
          {mobileOpen
            ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden" style={{ background: 'rgba(250,248,245,0.96)', backdropFilter: 'saturate(180%) blur(24px)', borderBottom: '1px solid rgba(0,0,0,0.04)', padding: '24px' }}>
          <div className="flex flex-col gap-4">
            {navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-base font-medium py-2 hover-line">{l.label}</a>)}
          </div>
        </div>
      )}
    </nav>
  )
}
