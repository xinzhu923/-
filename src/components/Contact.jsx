import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAnimationReady } from '../App'
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi'

const contactItems = [
  { icon: <FiMail />, label: '邮箱', value: 'your@email.com', href: 'mailto:your@email.com' },
  { icon: <FiPhone />, label: '电话', value: '+86 138-0000-0000', href: 'tel:+8613800000000' },
  { icon: <FiMapPin />, label: '家乡', value: '辽宁省 · 铁岭市', href: null },
]

const socialLinks = [
  { icon: <FiGithub />, label: 'GitHub', href: '#' },
  { icon: <FiTwitter />, label: 'Twitter', href: '#' },
  { icon: <FiInstagram />, label: 'Instagram', href: '#' },
]

export default function Contact({ openingDone }) {
  const { reducedMotion } = useAnimationReady()
  const sectionRef = useRef(null), labelRef = useRef(null), titleRef = useRef(null), descRef = useRef(null)
  const socialsRef = useRef(null), contactCardsRef = useRef([]), ctaBtnRef = useRef(null), footerRef = useRef(null)

  useEffect(() => {
    if (!reducedMotion) return
    ;[labelRef, titleRef, descRef, ctaBtnRef, footerRef].forEach(r => { if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'none' } })
    contactCardsRef.current.forEach(el => { if (el) { el.style.opacity = '1'; el.style.transform = 'none' } })
    if (socialsRef.current) socialsRef.current.querySelectorAll('a').forEach(a => { a.style.opacity = '1'; a.style.transform = 'none' })
  }, [reducedMotion])

  useEffect(() => {
    if (!openingDone || reducedMotion) return
    const ctx = gsap.context(() => {
      const s = sectionRef.current; if (!s) return
      const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 78%', once: true } })
      if (labelRef.current) tl.fromTo(labelRef.current, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', force3D: true }, 0)
      if (titleRef.current) tl.fromTo(titleRef.current, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', force3D: true }, 0.1)
      if (descRef.current) tl.fromTo(descRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.3)
      if (socialsRef.current) { const icons = socialsRef.current.querySelectorAll('a'); tl.fromTo(icons, { y: 30, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power4.out', force3D: true }, 0.5) }
      const cs = contactCardsRef.current.filter(Boolean); if (cs.length) tl.fromTo(cs, { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power4.out', force3D: true }, 0.5)
      if (ctaBtnRef.current) tl.fromTo(ctaBtnRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power4.out', force3D: true }, 0.8)
      if (footerRef.current) tl.fromTo(footerRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power4.out', force3D: true }, 1.0)
    }, sectionRef)
    return () => ctx.revert()
  }, [openingDone, reducedMotion])

  return (
    <section id="contact" ref={sectionRef} className="relative min-h-screen flex items-center py-32 md:py-40" style={{ background: '#F8FAFC' }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="container-site relative z-10 w-full">
        <div className="contact-grid grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <p ref={labelRef} className="section-label" style={{ opacity: reducedMotion ? 1 : 0 }}>Contact</p>
            <h2 ref={titleRef} className="contact-title text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-8" style={{ color: 'var(--text-heading)', opacity: reducedMotion ? 1 : 0 }}>
              一起<br />
              <span style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6, #F97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>交流成长</span>
            </h2>
            <p ref={descRef} className="text-lg leading-relaxed max-w-md mb-12" style={{ color: 'var(--text-secondary)', opacity: reducedMotion ? 1 : 0 }}>
              无论你是想交流技术、合作项目，还是单纯想聊聊天，都欢迎与我联系。期待与每一个有趣的灵魂相遇。
            </p>
            <div ref={socialsRef} className="flex gap-4">
              {socialLinks.map(link => (
                <a key={link.label} href={link.href} className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{ background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)', color: 'var(--text-muted)', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--blue)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(59,130,246,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.03)' }}
                  title={link.label}>{link.icon}</a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="space-y-5">
              {contactItems.map((item, i) => (
                <div key={item.label} ref={el => { if (el) contactCardsRef.current[i] = el }}
                  className="glass-card p-6" style={{ opacity: reducedMotion ? 1 : 0 }}>
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-5" style={{ color: 'inherit', textDecoration: 'none' }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--blue)' }}>{item.icon}</div>
                      <div className="flex-1">
                        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                        <p className="font-semibold transition-colors" style={{ color: 'var(--text-heading)' }}>{item.value}</p>
                      </div>
                      <FiArrowUpRight style={{ color: 'var(--text-muted)' }} />
                    </a>
                  ) : (
                    <div className="flex items-center gap-5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.08)', color: 'var(--blue)' }}>{item.icon}</div>
                      <div className="flex-1">
                        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                        <p className="font-semibold" style={{ color: 'var(--text-heading)' }}>{item.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <a ref={ctaBtnRef} href="mailto:your@email.com"
              className="btn-gradient mt-8 w-full justify-center text-center"
              style={{ opacity: reducedMotion ? 1 : 0 }}>
              发送邮件 <FiArrowUpRight />
            </a>
          </div>
        </div>

        <div ref={footerRef} className="mt-32 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: '1px solid rgba(0,0,0,0.06)', color: 'var(--text-muted)', opacity: reducedMotion ? 1 : 0 }}>
          <p>© 2025 刘芯竹. All rights reserved.</p>
          <p>脚踏实地，仰望星空。</p>
        </div>
      </div>
    </section>
  )
}
