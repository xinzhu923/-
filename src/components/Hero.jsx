import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useAnimationReady } from '../App'

/* ============================================================
   Particle Canvas — Soft Macaron Particles
   ============================================================ */
function ParticleCanvas({ disabled }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (disabled) return
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true })
    let animationId, lastFrameTime = 0
    const FRAME_INTERVAL = 33
    const PARTICLE_COUNT = window.innerWidth < 768 ? 18 : 32
    const CONNECTION_DIST = 80
    const MAX_DPR = 2
    let particles = [], connectionPairs = [], frameCount = 0

    const COLORS = [
      'rgba(126, 200, 200, 0.32)',
      'rgba(184, 168, 216, 0.28)',
      'rgba(240, 168, 144, 0.24)',
    ]

    function buildConnectionPairs() {
      connectionPairs = []
      for (let i = 0; i < PARTICLE_COUNT; i++)
        for (let j = i + 1; j < PARTICLE_COUNT; j++)
          if ((i + j) % 4 !== 0) connectionPairs.push([i, j])
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    class Particle {
      constructor(w, h) {
        this.x = Math.random() * w; this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.28
        this.vy = (Math.random() - 0.5) * 0.28
        this.size = Math.random() * 2 + 0.5
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)]
      }
      update(w, h) { this.x += this.vx; this.y += this.vy; if (this.x < -10) this.x = w + 10; if (this.x > w + 10) this.x = -10; if (this.y < -10) this.y = h + 10; if (this.y > h + 10) this.y = -10 }
      draw(ctx) { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill() }
    }

    function init() { resize(); particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(canvas.offsetWidth, canvas.offsetHeight)); buildConnectionPairs() }

    function animate(timestamp) {
      const elapsed = timestamp - lastFrameTime
      if (elapsed < FRAME_INTERVAL) { animationId = requestAnimationFrame(animate); return }
      lastFrameTime = timestamp; frameCount++
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      if (frameCount % 3 === 0) {
        ctx.strokeStyle = 'rgba(160, 160, 160, 0.10)'; ctx.lineWidth = 0.5
        for (const [i, j] of connectionPairs) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y
          if (dx * dx + dy * dy < CONNECTION_DIST * CONNECTION_DIST) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke() }
        }
      }
      for (const p of particles) { p.update(w, h); p.draw(ctx) }
      animationId = requestAnimationFrame(animate)
    }

    const hv = () => { if (document.hidden) cancelAnimationFrame(animationId); else { lastFrameTime = 0; animationId = requestAnimationFrame(animate) } }
    document.addEventListener('visibilitychange', hv)
    init(); animationId = requestAnimationFrame(animate)
    window.addEventListener('resize', init)
    return () => { cancelAnimationFrame(animationId); document.removeEventListener('visibilitychange', hv); window.removeEventListener('resize', init) }
  }, [disabled])

  if (disabled) return null
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0 }} data-hero-canvas aria-hidden="true" />
}

/* ============================================================
   Hero Section — Cream + Macaron
   ============================================================ */
export default function Hero({ curtainGone }) {
  const { reducedMotion } = useAnimationReady()
  const sectionRef = useRef(null)
  const labelRef = useRef(null), line1Ref = useRef(null), line2Ref = useRef(null)
  const subtitleRef = useRef(null), ctasRef = useRef(null), scrollRef = useRef(null)

  useEffect(() => {
    if (!reducedMotion) return
    ;[labelRef, line1Ref, line2Ref, subtitleRef, ctasRef, scrollRef].forEach(r => { if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'none' } })
    const c = sectionRef.current?.querySelector('[data-hero-canvas]'); if (c) c.style.opacity = '0.4'
  }, [reducedMotion])

  useEffect(() => {
    if (!curtainGone || reducedMotion) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      const c = sectionRef.current?.querySelector('[data-hero-canvas]'); if (c) tl.to(c, { opacity: 0.4, duration: 1.1, ease: 'power3.in' }, 0)
      if (line1Ref.current) { tl.fromTo(line1Ref.current, { yPercent: 115, scaleY: 0.85 }, { yPercent: -4, scaleY: 1.03, duration: 0.75, ease: 'power4.out', force3D: true }, 0.15); tl.to(line1Ref.current, { yPercent: 0, scaleY: 1, duration: 0.45, ease: 'power2.inOut', force3D: true }, 0.75) }
      if (line2Ref.current) { tl.fromTo(line2Ref.current, { yPercent: 115, scaleY: 0.85 }, { yPercent: -4, scaleY: 1.03, duration: 0.75, ease: 'power4.out', force3D: true }, 0.35); tl.to(line2Ref.current, { yPercent: 0, scaleY: 1, duration: 0.45, ease: 'power2.inOut', force3D: true }, 0.95) }
      if (labelRef.current) tl.fromTo(labelRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.55)
      if (subtitleRef.current) tl.fromTo(subtitleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.75)
      if (ctasRef.current) { const btns = ctasRef.current.querySelectorAll('a'); tl.fromTo(btns, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power4.out', force3D: true }, 0.95) }
      if (scrollRef.current) tl.fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power3.out' }, 1.3)
    }, sectionRef)
    return () => ctx.revert()
  }, [curtainGone, reducedMotion])

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[700px] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F7F4F0 0%, #FAF8F5 35%, #F3F2F7 100%)' }}>
      <div className="hero-bg"><ParticleCanvas disabled={reducedMotion} /></div>

      {/* Soft glow orbs — macaron */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] rounded-full z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(126,200,200,0.10) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] rounded-full z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,168,216,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,168,144,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="container-site relative z-10">
        <div className="max-w-3xl">
          <p ref={labelRef} className="section-label" style={{ opacity: reducedMotion ? 1 : 0 }}>
            计算机科学与技术 · 在读本科生
          </p>

          <h1 className="hero-title text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-2">
            <span className="text-reveal-wrapper">
              <span ref={line1Ref} className="text-reveal-inner" style={{ color: 'var(--text-heading)' }}>你好，我是</span>
            </span>
          </h1>

          <h1 className="hero-title text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8">
            <span className="text-reveal-wrapper">
              <span ref={line2Ref} className="text-reveal-inner"
                style={{ background: 'var(--gradient-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                刘芯竹
              </span>
            </span>
          </h1>

          <p ref={subtitleRef} className="hero-subtitle text-lg md:text-xl max-w-xl leading-relaxed mb-12"
            style={{ color: 'var(--text-body)', opacity: reducedMotion ? 1 : 0 }}>
            沉稳踏实 · 自律进取 · 持续成长 —
            专注于计算机科学，以逻辑思维和踏实态度，
            一步步构建属于自己的技术未来。
          </p>

          <div ref={ctasRef} className="hero-cta flex flex-wrap gap-4">
            <a href="#projects" className="btn-gradient">查看项目 <span>↓</span></a>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 animate-float pointer-events-none hidden md:flex"
        style={{ opacity: reducedMotion ? 1 : 0 }}>
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>Scroll</span>
        <div className="w-px h-8 rounded" style={{ background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
      </div>
    </section>
  )
}
