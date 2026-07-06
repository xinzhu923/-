import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAnimationReady } from '../App'
import { FiCode, FiBookOpen, FiUsers, FiTarget, FiShield, FiMessageCircle } from 'react-icons/fi'

const skills = [
  { icon: <FiCode size={20}/>, title: '编程基础扎实', description: '系统学习计算机专业核心课程，掌握数据结构、算法等基础知识，具备良好的编程思维与代码能力。', color: '#7EC8C8' },
  { icon: <FiBookOpen size={20}/>, title: '自主学习能力强', description: '能够主动规划学习任务、查漏补缺。面对新技术和新知识，善于利用多种资源快速上手。', color: '#B8A8D8' },
  { icon: <FiUsers size={20}/>, title: '团队协作', description: '善于与人沟通协作，能够积极配合团队完成各项任务。责任心强，在团队中能够主动承担自己的角色。', color: '#F0A890' },
  { icon: <FiShield size={20}/>, title: '抗压能力突出', description: '面对学习难题可以耐心钻研、坚持攻克。在压力环境下保持冷静，以沉稳心态寻找解决方案。', color: '#7EC8C8' },
  { icon: <FiTarget size={20}/>, title: '目标规划清晰', description: '从在校专业深耕到大厂职业目标，每一步都有明确的规划。以终为始，持续积累核心竞争力。', color: '#B8A8D8' },
  { icon: <FiMessageCircle size={20}/>, title: '数学与英语优势', description: '数学逻辑体系锻炼思维能力，契合计算机专业需求；英语能力帮助查阅专业外文资料，助力专业提升。', color: '#F0A890' },
]

export default function Skills({ openingDone }) {
  const { reducedMotion } = useAnimationReady()
  const sectionRef = useRef(null), labelRef = useRef(null), titleRef = useRef(null), descRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    if (!reducedMotion) return
    ;[labelRef, titleRef, descRef].forEach(r => { if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'none' } })
    cardRefs.current.forEach(el => { if (el) { el.style.opacity = '1'; el.style.transform = 'none' } })
  }, [reducedMotion])

  useEffect(() => {
    if (!openingDone || reducedMotion) return
    const ctx = gsap.context(() => {
      const s = sectionRef.current; if (!s) return
      const tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top 75%', once: true } })
      if (labelRef.current) tl.fromTo(labelRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', force3D: true }, 0)
      if (titleRef.current) tl.fromTo(titleRef.current, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power4.out', force3D: true }, 0.12)
      if (descRef.current) tl.fromTo(descRef.current, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', force3D: true }, 0.25)
      const cards = cardRefs.current.filter(Boolean)
      if (cards.length) tl.fromTo(cards, { y: 60, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: { each: 0.1, from: 'start', grid: [3, 2] }, ease: 'power4.out', force3D: true }, 0.4)
    }, sectionRef)
    return () => ctx.revert()
  }, [openingDone, reducedMotion])

  return (
    <section id="skills" ref={sectionRef} className="relative" style={{ background: '#FAF8F5' }}>
      <div className="container-site">
        <div className="section-header">
          <p ref={labelRef} className="section-label" style={{ opacity: reducedMotion ? 1 : 0 }}>Capabilities</p>
          <h2 ref={titleRef} className="section-title" style={{ opacity: reducedMotion ? 1 : 0 }}>核心优势</h2>
          <p ref={descRef} className="section-desc" style={{ opacity: reducedMotion ? 1 : 0 }}>
            持续积累的专业能力与个人素养，为未来的技术成长奠定坚实基础。
          </p>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, index) => (
            <div key={skill.title} ref={el => { if (el) cardRefs.current[index] = el }} className="group" style={{ opacity: reducedMotion ? 1 : 0 }}>
              <div className="glass-card h-full p-8">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 transition-all duration-500"
                  style={{ background: 'rgba(0,0,0,0.02)', color: 'var(--text-muted)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${skill.color}18`; e.currentTarget.style.color = skill.color }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.02)'; e.currentTarget.style.color = 'var(--text-muted)' }}>
                  {skill.icon}
                </div>
                <h3 className="card-title mb-3">{skill.title}</h3>
                <p className="card-body">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
