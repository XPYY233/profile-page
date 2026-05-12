import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CalendarClock,
  Code2,
  Download,
  Gauge,
  Mail,
  MapPin,
  Network,
  Orbit,
  Satellite,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { profile, type ProfileLink } from './profile'

type Page = 'home' | 'profile' | 'research' | 'projects' | 'contact'

const pages: { id: Page; label: string }[] = [
  { id: 'home', label: '首页' },
  { id: 'profile', label: '档案' },
  { id: 'research', label: '研究' },
  { id: 'projects', label: '项目' },
  { id: 'contact', label: '联系' },
]

const linkIcons: Record<ProfileLink['kind'], ComponentType<{ size?: number }>> = {
  email: Mail,
  github: Code2,
  scholar: BookOpen,
  linkedin: BriefcaseBusiness,
}

const floatingNotes = [
  'W',
  'Mo',
  'Ta',
  'V',
  'Nb',
  'MD',
  'MLIP',
  'ΔE',
  'LAMMPS',
  'MACE',
  'AI',
  'σ',
]

function getPageFromHash(): Page {
  const hashPage = window.location.hash.replace('#/', '')
  return pages.some((page) => page.id === hashPage) ? (hashPage as Page) : 'home'
}

function ScientificBackdrop() {
  return (
    <div className="scientific-backdrop" aria-hidden="true">
      <div className="backdrop-orbit orbit-one" />
      <div className="backdrop-orbit orbit-two" />
      <div className="backdrop-lattice">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      {floatingNotes.map((note, index) => (
        <span className={`float-note note-${index + 1}`} key={note}>
          {note}
        </span>
      ))}
    </div>
  )
}

function RouteLoader({ active, label }: { active: boolean; label: string }) {
  return (
    <div className={`route-loader ${active ? 'is-active' : ''}`} aria-hidden={!active}>
      <div className="loader-ink" aria-hidden="true">
        <span className="pen-nib" />
        <p>writing</p>
        <strong>{label}</strong>
        <i />
      </div>
    </div>
  )
}

function ResearchMap() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nodes = Array.from({ length: 42 }, (_, index) => ({
      angle: (index / 42) * Math.PI * 2,
      orbit: 0.18 + (index % 6) * 0.065,
      speed: 0.00018 + (index % 5) * 0.00005,
      radius: 1.4 + (index % 4) * 0.42,
      phase: index * 0.73,
    }))

    let frame = 0
    let animationId = 0
    let width = 0
    let height = 0
    let pixelRatio = 1

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      const centerX = width * 0.5
      const centerY = height * 0.5
      const scale = Math.min(width, height)
      const time = reduceMotion.matches ? 900 : frame

      context.fillStyle = 'rgba(7, 12, 16, 0.42)'
      context.fillRect(0, 0, width, height)

      context.save()
      context.translate(centerX, centerY)
      context.strokeStyle = 'rgba(143, 255, 214, 0.13)'
      context.lineWidth = 1

      for (let index = 0; index < 5; index += 1) {
        context.beginPath()
        context.ellipse(
          0,
          0,
          scale * (0.18 + index * 0.07),
          scale * (0.08 + index * 0.038),
          -0.48,
          0,
          Math.PI * 2,
        )
        context.stroke()
      }

      const points = nodes.map((node) => {
        const drift = time * node.speed + node.phase
        const x = Math.cos(node.angle + drift) * node.orbit * scale
        const y =
          Math.sin(node.angle + drift * 1.3) * node.orbit * scale * 0.47 +
          Math.sin(drift * 2) * 8
        return { ...node, x, y }
      })

      points.forEach((point, index) => {
        for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
          const next = points[nextIndex]
          const distance = Math.hypot(point.x - next.x, point.y - next.y)
          if (distance < scale * 0.18) {
            context.beginPath()
            context.strokeStyle = `rgba(126, 245, 208, ${0.17 - distance / scale})`
            context.moveTo(point.x, point.y)
            context.lineTo(next.x, next.y)
            context.stroke()
          }
        }
      })

      points.forEach((point, index) => {
        const pulse = Math.sin(time * 0.018 + point.phase) * 0.5 + 0.5
        context.beginPath()
        context.fillStyle =
          index % 7 === 0
            ? `rgba(255, 156, 107, ${0.72 + pulse * 0.24})`
            : `rgba(159, 255, 221, ${0.55 + pulse * 0.28})`
        context.arc(point.x, point.y, point.radius + pulse * 1.1, 0, Math.PI * 2)
        context.fill()
      })

      const gradient = context.createRadialGradient(0, 0, 0, 0, 0, scale * 0.32)
      gradient.addColorStop(0, 'rgba(255, 244, 214, 0.23)')
      gradient.addColorStop(0.45, 'rgba(96, 239, 201, 0.12)')
      gradient.addColorStop(1, 'rgba(96, 239, 201, 0)')
      context.fillStyle = gradient
      context.beginPath()
      context.arc(0, 0, scale * 0.36, 0, Math.PI * 2)
      context.fill()
      context.restore()

      frame += 1
      if (!reduceMotion.matches) {
        animationId = window.requestAnimationFrame(draw)
      }
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    const motionListener = () => draw()
    reduceMotion.addEventListener('change', motionListener)

    return () => {
      window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      reduceMotion.removeEventListener('change', motionListener)
    }
  }, [])

  return (
    <div className="research-map" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="map-readout">
        <span>signal density</span>
        <strong>87.4%</strong>
      </div>
    </div>
  )
}

function SignalTicker() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % profile.now.length)
    }, 2400)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="signal-ticker" aria-live="polite">
      <span>{profile.now[active].label}</span>
      <strong>{profile.now[active].value}</strong>
    </div>
  )
}

function HomePage({ goTo }: { goTo: (page: Page) => void }) {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">
          <Satellite size={16} />
          Personal profile / {profile.location}
        </p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="tagline">{profile.tagline}</p>
        <p className="hand-note">margin note: keep every claim traceable to data, model, or literature.</p>
        <SignalTicker />
        <dl className="hero-ledger" aria-label="主页摘要">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="hero-actions" aria-label="主要操作">
          <a className="button primary" href={profile.cvPath}>
            <Download size={18} />
            下载 CV
          </a>
          <button className="button secondary" type="button" onClick={() => goTo('contact')}>
            <Mail size={18} />
            联系我
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="instrument-label">
          <span>Live research atlas</span>
          <strong>Protocol 03</strong>
        </div>
        <ResearchMap />
        <div className="orbit-note">
          <Orbit size={18} />
          <span>Research orbit: AI + Materials + Automation</span>
        </div>
        <aside className="profile-snapshot" aria-label="个人状态快照">
          <div className="identity-seal" aria-hidden="true">
            <span>FJR</span>
            <small>profile node</small>
          </div>
          <div className="snapshot-details">
            <p>
              <MapPin size={16} />
              {profile.location}
            </p>
            <p>
              <Activity size={16} />
              {profile.availability}
            </p>
          </div>
        </aside>
        <p className="formula-note" aria-hidden="true">
          σ = f(data, potential, validation)
        </p>
      </div>
    </section>
  )
}

function ProfilePage() {
  return (
    <section className="profile-page page-panel" aria-labelledby="profile-title">
      <div className="section-heading">
        <p className="section-kicker">Profile Snapshot</p>
        <h2 id="profile-title">一个面向研究协作的个人资料页</h2>
      </div>
      <div className="now-grid">
        {profile.now.map((item) => (
          <article className="now-item" key={item.label}>
            <CalendarClock size={18} aria-hidden="true" />
            <p>{item.label}</p>
            <span>{item.value}</span>
          </article>
        ))}
      </div>
      <p className="hand-note profile-note">revision mark: current profile is optimized for research discussion, not personal branding noise.</p>
      <ol className="timeline-list profile-timeline">
        {profile.timeline.map((item) => (
          <li key={item.title}>
            <span>{item.year}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <Gauge size={20} aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="skill-cloud" aria-label="能力标签">
        {profile.skills.map((skill) => (
          <span key={skill}>
            <Brain size={16} />
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

function ResearchPage() {
  return (
    <section className="research-page page-panel" aria-labelledby="research-title">
      <div className="section-heading">
        <p className="section-kicker">Research Fields</p>
        <h2 id="research-title">把复杂系统拆成可验证的研究信号</h2>
      </div>
      <div className="research-layout">
        <ResearchMap />
        <div className="research-grid">
          {profile.researchAreas.map((area, index) => (
            <article className="research-card" key={area.title}>
              <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
              <p>{area.signal}</p>
              <h3>{area.title}</h3>
              <span>{area.description}</span>
              <div className="signal-bar" aria-hidden="true">
                <i style={{ width: `${66 + index * 11}%` }} />
              </div>
              <small className="card-note">checked hypothesis #{index + 1}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsPage() {
  const filters = ['All', ...profile.projects.map((project) => project.status)]
  const [filter, setFilter] = useState(filters[0])
  const [selected, setSelected] = useState(0)
  const visibleProjects = profile.projects.filter((project) => filter === 'All' || project.status === filter)
  const selectedProject = visibleProjects[selected] ?? visibleProjects[0]

  return (
    <section className="projects-section projects-page page-panel" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="section-kicker">Selected Projects</p>
        <h2 id="projects-title">项目以研究路线、知识系统和工具链展开</h2>
      </div>
      <div className="filter-row" aria-label="项目筛选">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item}
            className={filter === item ? 'is-active' : undefined}
            key={item}
            type="button"
            onClick={() => {
              setFilter(item)
              setSelected(0)
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-workbench">
        <div className="project-list">
          {visibleProjects.map((project, index) => (
            <button
              className={`project-card ${selected === index ? 'is-selected' : ''}`}
              key={project.title}
              type="button"
              onClick={() => setSelected(index)}
            >
              <div>
                <p className="project-status">{project.status}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </div>
              <div className="tag-row" aria-label={`${project.title} 技术标签`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <ArrowUpRight className="project-arrow" size={22} aria-hidden="true" />
            </button>
          ))}
        </div>
        {selectedProject && (
          <aside className="project-detail" aria-live="polite">
            <small className="lab-stamp">lab notebook excerpt</small>
            <p>{selectedProject.status}</p>
            <h3>{selectedProject.title}</h3>
            <span>{selectedProject.description}</span>
            <div className="tag-row">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </aside>
        )}
      </div>
    </section>
  )
}

function ContactPage() {
  const primaryLinks = profile.links.slice(0, 4)

  return (
    <section className="contact-section contact-page page-panel" aria-labelledby="contact-title">
      <div>
        <p className="section-kicker">Contact</p>
        <h2 id="contact-title">欢迎交流研究、项目和协作想法</h2>
        <p className="hand-note">preferred topics: simulation workflow, ML potential validation, research automation.</p>
        <p>
          这里目前是可替换模板。把邮箱、学术主页和项目链接改成真实信息后，它就可以直接作为个人主页上线。
        </p>
      </div>
      <div className="contact-links">
        {primaryLinks.map((link) => {
          const Icon = linkIcons[link.kind]
          return (
            <a
              href={link.href}
              key={link.label}
              rel={link.kind === 'email' ? undefined : 'noreferrer'}
              target={link.kind === 'email' ? undefined : '_blank'}
            >
              <Icon size={18} />
              {link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )
        })}
      </div>
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState<Page>(getPageFromHash)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const syncPage = () => {
      setIsLoading(true)
      setActivePage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', syncPage)

    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  const goTo = useCallback((page: Page) => {
    setIsLoading(true)
    window.location.hash = page === 'home' ? '#/' : `#/${page}`
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 360)

    return () => window.clearTimeout(timer)
  }, [activePage])

  const currentPage = useMemo(() => {
    switch (activePage) {
      case 'profile':
        return <ProfilePage />
      case 'research':
        return <ResearchPage />
      case 'projects':
        return <ProjectsPage />
      case 'contact':
        return <ContactPage />
      default:
        return <HomePage goTo={goTo} />
    }
  }, [activePage, goTo])

  const activePageLabel = pages.find((page) => page.id === activePage)?.label ?? '首页'

  return (
    <>
      <ScientificBackdrop />
      <RouteLoader active={isLoading} label={activePageLabel} />
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        跳到主要内容
      </a>

      <header className="site-header">
        <a className="brand-mark" href="#/" aria-label={`${profile.name} 主页`}>
          <span>FJR</span>
        </a>
        <p className="header-note">Academic homepage / research archive</p>
        <nav aria-label="主导航">
          {pages.map((page) => (
            <a
              aria-current={activePage === page.id ? 'page' : undefined}
              href={page.id === 'home' ? '#/' : `#/${page.id}`}
              key={page.id}
            >
              {page.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="page-shell" id="main" key={activePage} tabIndex={-1}>
        {currentPage}
      </main>

      <footer>
        <Network size={16} />
        <span>Built as a living academic homepage system.</span>
      </footer>
    </>
  )
}

export default App
