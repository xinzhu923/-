import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAnimationReady } from '../App'
import { FiMapPin, FiBookOpen, FiCalendar } from 'react-icons/fi'

const stats = [
  { label: '专业课程', value: 12, suffix: '+' },
  { label: '个人项目', value: 5, suffix: '+' },
  { label: '自学时长/h', value: 800, suffix: '+' },
  { label: 'GPA', value: 3.7, suffix: '' },
]

function AnimatedStat({ value, suffix, label, animateIn }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!animateIn) { setCount(value); return }
    let c = 0; const step = value / (2000 / 16)
    const t = setInterval(() => { c += step; if (c >= value) { setCount(value); clearInterval(t) } else setCount(Math.floor(c)) }, 16)
    return () => clearInterval(t)
  }, [animateIn, value])
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold mb-1 tracking-tight" style={{ color: 'var(--text-heading)' }}>{count}{suffix}</div>
      <div className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>{label}</div>
    </div>
  )
}

export default function About({ openingDone }) {
  const { reducedMotion } = useAnimationReady()
  const sectionRef = useRef(null), labelRef = useRef(null), titleRef = useRef(null)
  const imageContainerRef = useRef(null), imageInnerRef = useRef(null)
  const floatingTag1Ref = useRef(null), floatingTag2Ref = useRef(null)
  const pillRefs = useRef([]), nameRef = useRef(null), roleRef = useRef(null)
  const textRefs = useRef([]), statsRef = useRef(null)
  const [statsAnimate, setStatsAnimate] = useState(false)

  useEffect(() => {
    if (!reducedMotion) return
    ;[labelRef, titleRef, nameRef, roleRef, statsRef].forEach(r => { if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'none' } })
    pillRefs.current.forEach(el => { if (el) { el.style.opacity = '1'; el.style.transform = 'none' } })
    textRefs.current.forEach(el => { if (el) { el.style.opacity = '1'; el.style.transform = 'none' } })
    if (imageInnerRef.current) imageInnerRef.current.style.clipPath = 'inset(0 0 0% 0)'
    if (floatingTag1Ref.current) { floatingTag1Ref.current.style.opacity = '1'; floatingTag1Ref.current.style.transform = 'none' }
    if (floatingTag2Ref.current) { floatingTag2Ref.current.style.opacity = '1'; floatingTag2Ref.current.style.transform = 'none' }
    setStatsAnimate(true)
  }, [reducedMotion])

  useEffect(() => {
    if (!openingDone || reducedMotion) return
    const ctx = gsap.context(() => {
      const s = sectionRef.current; if (!s) return
      const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 78%', once: true } })
      if (labelRef.current) tl.fromTo(labelRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', force3D: true }, 0)
      if (titleRef.current) tl.fromTo(titleRef.current, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power4.out', force3D: true }, 0.12)
      if (imageContainerRef.current) gsap.to(imageContainerRef.current, { y: -50, ease: 'none', scrollTrigger: { trigger: imageContainerRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } })
      if (imageInnerRef.current) {
        tl.fromTo(imageInnerRef.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.inOut' }, 0.2)
        const target = imageInnerRef.current.querySelector('.img-scale-target') || imageInnerRef.current
        tl.fromTo(target, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: 'power4.out' }, 0.2)
      }
      if (floatingTag1Ref.current) tl.fromTo(floatingTag1Ref.current, { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.7)
      if (floatingTag2Ref.current) tl.fromTo(floatingTag2Ref.current, { x: 35, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.85)
      const pills = pillRefs.current.filter(Boolean); if (pills.length) tl.fromTo(pills, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power4.out', force3D: true }, 0.4)
      if (nameRef.current) tl.fromTo(nameRef.current, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.5)
      if (roleRef.current) tl.fromTo(roleRef.current, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power4.out', force3D: true }, 0.55)
      const txts = textRefs.current.filter(Boolean); if (txts.length) tl.fromTo(txts, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power4.out', force3D: true }, 0.6)
      if (statsRef.current) { tl.fromTo(statsRef.current, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.8); tl.call(() => setStatsAnimate(true), undefined, 0.8) }
    }, sectionRef)
    return () => ctx.revert()
  }, [openingDone, reducedMotion])

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden" style={{ background: '#FAF8F5' }}>
      <div className="absolute top-1/3 -left-48 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(126,200,200,0.06) 0%, transparent 70%)', filter: 'blur(70px)' }} />

      <div className="container-site relative z-10">
        <div className="section-header">
          <p ref={labelRef} className="section-label" style={{ opacity: reducedMotion ? 1 : 0 }}>About Me</p>
          <h2 ref={titleRef} className="section-title" style={{ opacity: reducedMotion ? 1 : 0 }}>关于</h2>
        </div>

        <div className="about-grid grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-16 lg:gap-20 items-start">
          {/* Left: Image */}
          <div ref={imageContainerRef} className="about-image-col relative max-w-[400px] mx-auto lg:mx-0">
            <div className="absolute -top-4 -left-4 w-32 h-32 rounded-tl-3xl" style={{ borderTop: '2px solid rgba(126,200,200,0.22)', borderLeft: '2px solid rgba(126,200,200,0.22)' }} />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-br-3xl" style={{ borderBottom: '2px solid rgba(184,168,216,0.15)', borderRight: '2px solid rgba(184,168,216,0.15)' }} />

            <div ref={imageInnerRef} className="img-reveal relative aspect-[3/4] rounded-3xl">
              <div className="img-reveal-inner absolute inset-0 rounded-3xl overflow-hidden img-scale-target"
                style={{ background: '#FFF', border: '1px solid rgba(0,0,0,0.04)', boxShadow: 'var(--shadow-sm)' }}>
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #FAF8F5, #F3F2F7)' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <div className="absolute inset-0 rounded-full" style={{ background: 'var(--cyan-soft)', border: '2px solid rgba(126,200,200,0.18)' }} />
                      <div className="absolute inset-2 rounded-full flex items-center justify-center" style={{ background: 'rgba(126,200,200,0.04)' }}>
                        <span className="text-5xl">🎓</span>
                      </div>
                      <svg className="absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)] -rotate-90" viewBox="0 0 160 160">
                        <circle cx="80" cy="80" r="76" fill="none" stroke="rgba(126,200,200,0.16)" strokeWidth="1" strokeDasharray="50 280" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>添加照片</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.92), transparent)' }}>
                  <p className="font-semibold text-lg" style={{ color: 'var(--text-heading)' }}>刘芯竹</p>
                  <p style={{ color: 'var(--cyan)', fontSize: '14px' }}>计算机科学与技术</p>
                </div>
              </div>
            </div>

            <div ref={floatingTag1Ref} className="floating-tag absolute -right-3 top-1/4 rounded-xl px-4 py-3"
              style={{ background: '#FFF', border: '1px solid rgba(0,0,0,0.04)', boxShadow: 'var(--shadow-md)', opacity: reducedMotion ? 1 : 0 }}>
              <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>在读院校</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>本科在读</p>
            </div>
            <div ref={floatingTag2Ref} className="floating-tag absolute -left-2 bottom-1/3 rounded-xl px-4 py-3"
              style={{ background: '#FFF', border: '1px solid rgba(0,0,0,0.04)', boxShadow: 'var(--shadow-md)', opacity: reducedMotion ? 1 : 0 }}>
              <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>目标方向</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--cyan)' }}>互联网大厂</p>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="about-pills flex flex-wrap gap-3 mb-8">
              {[{ icon: <FiCalendar size={14}/>, text: '2007.11.02', accent: true }, { icon: <FiMapPin size={14}/>, text: '辽宁 · 铁岭', accent: false }, { icon: <FiBookOpen size={14}/>, text: '计算机科学与技术', accent: false }].map((p, i) => (
                <span key={p.text} ref={el => { if (el) pillRefs.current[i] = el }} className={`pill ${p.accent ? 'accent' : ''}`} style={{ opacity: reducedMotion ? 1 : 0 }}>
                  {p.icon} {p.text}
                </span>
              ))}
            </div>

            <h3 ref={nameRef} className="text-3xl md:text-4xl font-bold mb-2 tracking-tight" style={{ color: 'var(--text-heading)', opacity: reducedMotion ? 1 : 0 }}>刘芯竹</h3>
            <p ref={roleRef} className="text-lg mb-8" style={{ color: 'var(--cyan)', opacity: reducedMotion ? 1 : 0 }}>本科生 · 技术探索者</p>

            <div className="space-y-4 leading-relaxed mb-10 max-w-xl card-body">
              <p ref={el => { if (el) textRefs.current[0] = el }} style={{ opacity: reducedMotion ? 1 : 0 }}>
                出生于2007年，来自辽宁省铁岭市，目前就读于<span style={{ color: 'var(--text-heading)', fontWeight: 600 }}>计算机科学与技术专业</span>。
                性格沉稳踏实、做事认真负责，拥有良好的自律能力与团队意识，对待学习积极主动，愿意不断突破自我、提升专业能力。
              </p>
              <p ref={el => { if (el) textRefs.current[1] = el }} style={{ opacity: reducedMotion ? 1 : 0 }}>
                课余时间热爱<span style={{ color: 'var(--text-heading)', fontWeight: 600 }}>羽毛球和台球</span>，
                两项运动不仅丰富了我的课余生活，也锻炼了专注力、判断力和耐力，让我能够在学习中保持冷静、沉稳的心态。
              </p>
            </div>

            <div ref={statsRef} className="about-stats grid grid-cols-4 gap-4 pt-10" style={{ borderTop: '1px solid rgba(0,0,0,0.04)', opacity: reducedMotion ? 1 : 0 }}>
              {stats.map(s => <AnimatedStat key={s.label} {...s} animateIn={statsAnimate} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
