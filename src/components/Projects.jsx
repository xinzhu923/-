import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAnimationReady } from '../App'
import { FiArrowUpRight } from 'react-icons/fi'
import ProjectIllustration from './ProjectIllustration'

const projects = [
  { id: 1, title: '数据结构可视化工具', category: '前端开发', description: '基于React开发的数据结构与算法可视化学习工具，帮助理解排序、搜索等经典算法的执行过程。', color: '#7EC8C8', soft: 'rgba(126,200,200,0.10)' },
  { id: 2, title: '个人博客系统', category: '全栈开发', description: '从零搭建的个人技术博客，支持Markdown编辑、标签分类与评论功能，记录学习成长。', color: '#B8A8D8', soft: 'rgba(184,168,216,0.10)' },
  { id: 3, title: '课程成绩管理系统', category: '后端开发', description: '基于Java+MySQL的成绩管理系统，实现学生信息管理、成绩录入与统计分析功能。', color: '#F0A890', soft: 'rgba(240,168,144,0.08)' },
  { id: 4, title: 'AI图像识别小应用', category: 'AI 探索', description: '利用Python与机器学习库实现的图像分类应用，探索人工智能在实际场景中的可能性。', color: '#7EC8C8', soft: 'rgba(126,200,200,0.08)' },
]

export default function Projects({ openingDone }) {
  const { reducedMotion } = useAnimationReady()
  const sectionRef = useRef(null), labelRef = useRef(null), titleRef = useRef(null), descRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    if (!reducedMotion) return
    ;[labelRef, titleRef, descRef].forEach(r => { if (r.current) { r.current.style.opacity = '1'; r.current.style.transform = 'none' } })
    cardRefs.current.forEach(el => { if (!el) return; el.style.opacity = '1'; el.style.transform = 'none'; const i = el.querySelector('[data-card-img]'); if (i) { i.style.clipPath = 'inset(0 0 0% 0)'; i.style.transform = 'none' }; const n = el.querySelector('[data-card-img-inner]'); if (n) n.style.transform = 'none' })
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
      if (cards.length) {
        tl.fromTo(cards, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power4.out', force3D: true }, 0.35)
        cards.forEach((card, i) => {
          const img = card.querySelector('[data-card-img]'); if (!img) return
          tl.fromTo(img, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.0, ease: 'power4.inOut' }, 0.35 + i * 0.12 + 0.08)
          const inner = img.querySelector('[data-card-img-inner]'); if (inner) tl.fromTo(inner, { scale: 1.10 }, { scale: 1, duration: 1.0, ease: 'power4.out' }, 0.35 + i * 0.12 + 0.08)
        })
      }
      cards.forEach(card => { const pc = card.querySelector('[data-card-parallax]'); if (pc) gsap.to(pc, { y: -24, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.5 } }) })
    }, sectionRef)
    return () => ctx.revert()
  }, [openingDone, reducedMotion])

  return (
    <section id="projects" ref={sectionRef} className="relative" style={{ background: '#F7F4F0' }}>
      <div className="container-site">
        <div className="section-header">
          <p ref={labelRef} className="section-label" style={{ opacity: reducedMotion ? 1 : 0 }}>Projects</p>
          <h2 ref={titleRef} className="section-title" style={{ opacity: reducedMotion ? 1 : 0 }}>项目实践</h2>
          <p ref={descRef} className="section-desc" style={{ opacity: reducedMotion ? 1 : 0 }}>
            在学习中积累，在实践中成长。每一个项目都是对所学知识的检验与延伸。
          </p>
        </div>

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div key={project.id} ref={el => { if (el) cardRefs.current[index] = el }} className="card-shine group cursor-pointer" style={{ opacity: reducedMotion ? 1 : 0 }}>
              <div className="glass-card overflow-hidden">
                <div data-card-parallax className="relative aspect-[16/10] overflow-hidden rounded-t-[20px]">
                  <div data-card-img className="absolute inset-0">
                    <div data-card-img-inner className="absolute inset-0">
                      <ProjectIllustration id={project.id} />
                    </div>
                  </div>
                  <div className="absolute top-5 left-5 z-10">
                    <span className="pill" style={{ background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(8px)' }}>{project.category}</span>
                  </div>
                  <div className="absolute bottom-5 right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    style={{ background: project.color, color: '#fff', boxShadow: `0 4px 12px ${project.soft}` }}>
                    <FiArrowUpRight size={16}/>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="card-title mb-3">{project.title}</h3>
                  <p className="card-body">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
