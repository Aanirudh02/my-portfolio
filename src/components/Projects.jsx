import { useState, useEffect, useRef, useCallback } from 'react'
import { Reveal } from '../hooks/useReveal'

const projects = [
  {
    id: 1,
    title: 'Pet Care Management System',
    tagline: 'Multi-service platform for pet care ecosystem',
    icon: '🐾',
    color: '#00d4ff',
    category: 'Full Stack',
    highlights: [
      'Built full-stack platform for vet consultation, trainer booking & grooming',
      'Integrated real-time chat using Redis for instant communication',
      'Scaled media handling with Cloudinary (100+ requests supported)',
    ],
    tech: ['Django', 'PostgreSQL', 'Redis', 'Cloudinary'],
    github: 'https://github.com/Aanirudh02/PetHub',
  
    featured: false,
  },
  {
    id: 2,
    title: 'Multi-Role E-Commerce Platform',
    tagline: 'Role-based product & delivery management system',
    icon: '🛒',
    color: '#a855f7',
    category: 'Full Stack',
    highlights: [
      'Designed system with seller, customer & delivery roles',
      'Implemented JWT authentication & real-time order tracking',
      'Managed 100+ product listings and order workflows',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/DIVAKAR-0110/Ecommerce-website--Edu-tantr',
    featured: false,
  },
  {
    id: 3,
    title: 'Smart Animal Health',
    tagline: 'AI-powered pet disease prediction system',
    icon: '🤖',
    color: '#86efac',
    category: 'AI/ML',
    highlights: [
      'Built CNN-based image classifier for disease detection',
      'Developed symptom-based ML model for prediction',
      'Integrated medicine recommendation system',
    ],
    tech: ['Python', 'Flask', 'TensorFlow', 'Scikit-learn'],
    github: 'https://github.com/Dharaneesh017/Pet-Disease-Predictor',
    featured: true,
  },
  {
    id: 4,
    title: 'Online Counseling Platform',
    tagline: 'Anonymous mental health support ecosystem',
    icon: '🧠',
    color: '#f472b6',
    category: 'Full Stack',
    highlights: [
      'Multi-role system: user, listener & consultant',
      'Anonymous posting & real-time interaction',
      'Community-driven problem solving',
    ],
    tech: ['React', 'Django'],
    github: 'https://github.com/Aanirudh02/Consultation',

    featured: false,
  },
  {
    id: 5,
    title: 'Supermarket Billing System',
    tagline: 'Desktop-based inventory & billing solution',
    icon: '🏪',
    color: '#fbbf24',
    category: 'System',
    highlights: [
      'Managed 200+ product inventory',
      'Automated invoice generation',
      'Role-based secure login system',
    ],
    tech: ['Java', 'JavaFX', 'MySQL'],
    github: 'https://github.com/Aanirudh02/Super-Market-Billing-System',
    featured: false,
  },
  {
    id: 6,
    title: 'Payment Simulation System',
    tagline: 'Simulated real-world payment workflows',
    icon: '💳',
    color: '#fb923c',
    category: 'Web',
    highlights: [
      'Implemented UPI, card & net banking flows',
      'Built secure validation & transaction logic',
      'Designed smooth user payment experience',
    ],
    tech: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/DhanujaKumar/Simulation-of-Online-Payment-System',
    featured: false,
  },
]

const FILTERS = ['All', 'Full Stack', 'AI/ML', 'Web', 'System']

function GithubIcon() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" style={{ display: 'block' }}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ display: 'block' }}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

/* Ripple effect */
function createRipple(e, color) {
  const el = e.currentTarget
  const circle = document.createElement('span')
  const d = Math.max(el.clientWidth, el.clientHeight)
  const rect = el.getBoundingClientRect()
  circle.style.cssText = `
    position:absolute;border-radius:50%;pointer-events:none;
    width:${d}px;height:${d}px;
    left:${e.clientX - rect.left - d / 2}px;
    top:${e.clientY - rect.top - d / 2}px;
    background:${color}28;
    transform:scale(0);animation:ripple-burst 0.55s ease-out forwards;
  `
  el.appendChild(circle)
  setTimeout(() => circle.remove(), 600)
}

/* Modal with closing animation */
function Modal({ project, onClose }) {
  const [closing, setClosing] = useState(false)
  const [ghTap, setGhTap] = useState(false)

  const handleClose = useCallback(() => {
    setClosing(true)
    setTimeout(onClose, 230)
  }, [onClose])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleClose])

  const handleGhClick = () => {
    setGhTap(true)
    setTimeout(() => setGhTap(false), 280)
  }

  return (
    <div
      className={`modal-backdrop${closing ? ' modal-closing' : ''}`}
      onClick={handleClose}
    >
      <div
        className={`modal-card${closing ? ' modal-card-closing' : ''}`}
        style={{ '--card-color': project.color }}
        onClick={e => e.stopPropagation()}
      >
        {/* Accent top bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          borderRadius: '20px 20px 0 0',
          background: `linear-gradient(90deg, ${project.color}, ${project.color}44)`,
        }} />

        <button className="modal-close" onClick={handleClose}>✕</button>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem', paddingTop: '0.25rem' }}>
          <span style={{
            fontSize: '3rem', lineHeight: 1,
            filter: `drop-shadow(0 0 18px ${project.color}55)`,
            animation: 'modal-icon-float 3s ease-in-out infinite',
            display: 'block',
          }}>{project.icon}</span>
          <div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.5rem', fontWeight: 800, color: '#f1f5f9', marginBottom: '0.3rem', lineHeight: 1.2 }}>{project.title}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: project.color, opacity: 0.88 }}>{project.tagline}</p>
          </div>
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: '#334155', letterSpacing: '2px', marginBottom: '0.75rem' }}>WHAT I BUILT</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {project.highlights.map((h, i) => (
              <li key={i} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6,
                display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
                animation: `modal-item-in 0.35s ${0.08 + i * 0.07}s both`,
              }}>
                <span style={{ color: project.color, flexShrink: 0, marginTop: '0.35rem', fontSize: '0.55rem' }}>▸</span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: '#334155', letterSpacing: '2px', marginBottom: '0.75rem' }}>TECH STACK</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.tech.map((t, i) => (
              <span key={t} className="modal-chip" style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem',
                color: project.color, background: `${project.color}18`,
                padding: '5px 14px', borderRadius: 100, border: `1px solid ${project.color}35`,
                animation: `modal-item-in 0.35s ${0.22 + i * 0.05}s both`,
                '--chip-color': project.color,
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-btn-primary"
            style={{ '--btn-color': project.color }}
            onClick={handleGhClick}
          >
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
              transform: ghTap ? 'scale(0.9)' : 'scale(1)',
              transition: 'transform 0.18s cubic-bezier(0.34,1.56,0.64,1)',
            }}>
              <GithubIcon /> View on GitHub ↗
            </span>
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-btn-secondary"
          >
            <ExternalIcon /> 
          </a>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 })
  const [modalOpen, setModalOpen] = useState(false)
  const [ghHovered, setGhHovered] = useState(false)
  const [ghClicked, setGhClicked] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    setTilt({ x: (nx - 0.5) * 16, y: -(ny - 0.5) * 16 })
    setMouse({ x: nx, y: ny })
  }, [])

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
    setMouse({ x: 0.5, y: 0.5 })
  }

  const handleCardClick = (e) => {
    createRipple(e, project.color)
    setTimeout(() => setModalOpen(true), 85)
  }

  const handleGhClick = (e) => {
    e.stopPropagation()
    setGhClicked(true)
    setTimeout(() => setGhClicked(false), 280)
  }

  // Parallax offsets — 3 distinct depth layers
  const layerIcon = {
    transform: hovered
      ? `translate(${(mouse.x - 0.5) * -10}px, ${(mouse.y - 0.5) * -10}px) scale(1.14)`
      : 'translate(0,0) scale(1)',
    transition: 'transform 0.38s cubic-bezier(0.23,1,0.32,1)',
  }
  const layerContent = {
    transform: hovered
      ? `translate(${(mouse.x - 0.5) * -4}px, ${(mouse.y - 0.5) * -5}px) translateY(-3px)`
      : 'translate(0,0) translateY(0)',
    transition: 'transform 0.38s cubic-bezier(0.23,1,0.32,1)',
  }
  const layerBg = {
    transform: hovered
      ? `translate(${(mouse.x - 0.5) * 14}px, ${(mouse.y - 0.5) * 14}px)`
      : 'translate(0,0)',
    opacity: hovered ? 0.18 : 0.06,
    transition: 'transform 0.38s ease, opacity 0.38s ease',
  }

  return (
    <>
      <div
        ref={cardRef}
        className="project-card"
        style={{
          animationDelay: `${index * 80}ms`,
          '--card-color': project.color,
          transform: hovered
            ? `translateY(-12px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(1.03)`
            : 'translateY(0) rotateX(0) rotateY(0) scale(1)',
          transition: 'transform 0.28s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.28s ease',
          boxShadow: hovered
            ? `0 28px 60px ${project.color}28, 0 0 0 1px ${project.color}50, inset 0 1px 0 rgba(255,255,255,0.06)`
            : '0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
      >
        {/* Layer 1 — BG blob (moves most, furthest back) */}
        <div className="card-glow-blob" style={{ background: project.color, ...layerBg }} />

        {/* Radial glow follows cursor */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16, pointerEvents: 'none',
          background: hovered
            ? `radial-gradient(ellipse at ${mouse.x * 100}% ${mouse.y * 100}%, ${project.color}0a 0%, transparent 65%)`
            : 'transparent',
          transition: 'background 0.25s ease',
        }} />

        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', position: 'relative', zIndex: 2 }}>

          {/* Layer 3 — Icon (closest, moves most) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', ...layerIcon }}>
            <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{project.icon}</span>
            {project.featured && (
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '0.52rem', letterSpacing: '2px',
                color: project.color, border: `1px solid ${project.color}55`,
                padding: '2px 7px', borderRadius: 100, background: `${project.color}15`,
              }}>★ FEATURED</span>
            )}
          </div>

          {/* GitHub with tooltip */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', bottom: 'calc(100% + 8px)', right: 0,
              background: '#0f172a', border: '1px solid rgba(255,255,255,0.09)',
              color: '#94a3b8', fontSize: '0.58rem', fontFamily: "'JetBrains Mono', monospace",
              padding: '4px 10px', borderRadius: 6, whiteSpace: 'nowrap',
              opacity: ghHovered ? 1 : 0,
              transform: ghHovered ? 'translateY(0)' : 'translateY(5px)',
              transition: 'opacity 0.16s ease, transform 0.16s ease',
              pointerEvents: 'none', zIndex: 20,
              boxShadow: `0 4px 16px rgba(0,0,0,0.4), 0 0 8px ${project.color}20`,
            }}>
              View on GitHub ↗
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
              style={{
                color: ghHovered ? project.color : '#475569',
                transform: ghHovered
                  ? `rotate(12deg) scale(${ghClicked ? 0.85 : 1.22})`
                  : ghClicked ? 'scale(0.85)' : 'scale(1)',
                filter: ghHovered ? `drop-shadow(0 0 7px ${project.color}80)` : 'none',
                transition: 'color 0.16s ease, transform 0.22s cubic-bezier(0.34,1.56,0.64,1), filter 0.16s ease',
              }}
              onMouseEnter={() => setGhHovered(true)}
              onMouseLeave={() => setGhHovered(false)}
              onClick={handleGhClick}
            >
              <GithubIcon />
            </a>
          </div>
        </div>

        {/* Layer 2 — Content (subtle mid-depth parallax) */}
        <div style={{ position: 'relative', zIndex: 1, ...layerContent }}>
          <h3 style={{
            fontFamily: "'Syne', sans-serif", fontSize: '1.05rem', fontWeight: 700,
            color: '#f1f5f9', marginBottom: '0.3rem', lineHeight: 1.3,
          }}>{project.title}</h3>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.72rem',
            color: project.color, marginBottom: '1rem', opacity: 0.85, letterSpacing: '0.3px',
          }}>{project.tagline}</p>

          {/* Highlights — slide up on hover */}
          <ul style={{
            listStyle: 'none', padding: 0, margin: '0 0 1.1rem 0',
            display: 'flex', flexDirection: 'column', gap: '0.4rem',
            transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
            transition: 'transform 0.3s ease',
          }}>
            {project.highlights.map((h, i) => (
              <li key={i} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem',
                color: '#94a3b8', lineHeight: 1.5,
                display: 'flex', gap: '0.5rem', alignItems: 'flex-start',
              }}>
                <span style={{ color: project.color, flexShrink: 0, marginTop: '0.15rem', fontSize: '0.6rem' }}>▸</span>
                {h}
              </li>
            ))}
          </ul>

          {/* Tech chips — bounce on hover */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {project.tech.map(t => (
              <span
                key={t}
                style={{
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem',
                  color: project.color, background: `${project.color}15`,
                  padding: '3px 9px', borderRadius: 100, border: `1px solid ${project.color}25`,
                  display: 'inline-block',
                  transition: 'background 0.2s, box-shadow 0.2s, transform 0.22s cubic-bezier(0.34,1.56,0.64,1)',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${project.color}30`
                  e.currentTarget.style.boxShadow = `0 0 10px ${project.color}55`
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = `${project.color}15`
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'none'
                }}
              >{t}</span>
            ))}
          </div>

          {/* Expand hint */}
          <div style={{
            marginTop: '1rem',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            transition: 'opacity 0.22s ease, transform 0.22s ease',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem',
            color: '#334155', letterSpacing: '1px',
          }}>CLICK TO EXPAND →</div>
        </div>
      </div>

      {modalOpen && <Modal project={project} onClose={() => setModalOpen(false)} />}
    </>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = projects.filter(p => activeFilter === 'All' || p.category === activeFilter)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

        .projects-section {
          padding: clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem);
          position: relative;
          overflow: hidden;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          animation: float-orb 12s ease-in-out infinite;
        }
        .orb-1 { width: 400px; height: 400px; background: #00d4ff08; top: -100px; right: -100px; animation-delay: 0s; }
        .orb-2 { width: 300px; height: 300px; background: #a855f708; bottom: 100px; left: -80px; animation-delay: 4s; }
        .orb-3 { width: 250px; height: 250px; background: #86efac08; top: 50%; right: 10%; animation-delay: 8s; }
        @keyframes float-orb {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-40px) scale(1.05); }
        }

        .filter-bar { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .filter-btn {
          font-size: 0.68rem; letter-spacing: 1px; padding: 7px 18px;
          border-radius: 100px; border: 1px solid #1e293b;
          background: transparent; color: #475569; cursor: pointer;
          transition: all 0.2s ease; font-family: 'JetBrains Mono', monospace;
        }
        .filter-btn:hover { border-color: #334155; color: #94a3b8; }
        .filter-btn.active { background: #f1f5f9; color: #0f172a; border-color: #f1f5f9; }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.25rem;
        }

        .project-card {
          background: rgba(15, 23, 42, 0.72);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 1.75rem;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transform-style: preserve-3d;
          animation: card-enter 0.5s cubic-bezier(0.23, 1, 0.32, 1) both;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }
        @keyframes card-enter {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .card-glow-blob {
          position: absolute;
          width: 180px; height: 180px;
          border-radius: 50%;
          filter: blur(55px);
          top: -50px; right: -50px;
          pointer-events: none;
        }

        .github-btn { display: block; line-height: 1; text-decoration: none; }

        /* Ripple */
        @keyframes ripple-burst {
          to { transform: scale(3); opacity: 0; }
        }

        /* Modal backdrop */
        .modal-backdrop {
          position: fixed; inset: 0;
          background: rgba(2, 6, 23, 0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          z-index: 1000;
          display: flex; align-items: center; justify-content: center;
          padding: 1.5rem;
          animation: backdrop-in 0.22s ease forwards;
        }
        .modal-backdrop.modal-closing { animation: backdrop-out 0.23s ease forwards; }
        @keyframes backdrop-in  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes backdrop-out { from { opacity: 1; } to { opacity: 0; } }

        .modal-card {
          background: #0b1424;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px; padding: 2.5rem;
          max-width: 560px; width: 100%;
          position: relative;
          box-shadow: 0 40px 100px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04);
          animation: modal-in 0.32s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        .modal-card.modal-card-closing { animation: modal-out 0.23s cubic-bezier(0.55,0,1,0.45) forwards; }
        @keyframes modal-in  { from { opacity:0; transform:scale(0.88) translateY(24px); } to { opacity:1; transform:scale(1) translateY(0); } }
        @keyframes modal-out { from { opacity:1; transform:scale(1) translateY(0); } to { opacity:0; transform:scale(0.9) translateY(16px); } }

        @keyframes modal-item-in {
          from { opacity:0; transform:translateX(-10px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes modal-icon-float {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-5px); }
        }

        /* Modal chips */
        .modal-chip {
          transition: transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
          cursor: default; display: inline-block;
        }
        .modal-chip:hover {
          transform: translateY(-3px) scale(1.08);
          box-shadow: 0 0 12px var(--chip-color, #00d4ff)45;
        }

        /* Modal buttons */
        .modal-btn-primary {
          display: inline-flex; align-items: center;
          font-family: 'JetBrains Mono', monospace; font-size: 0.72rem;
          color: var(--btn-color, #00d4ff);
          border: 1px solid rgba(255,255,255,0.12);
          padding: 0.6rem 1.25rem; border-radius: 8px;
          text-decoration: none;
          background: color-mix(in srgb, var(--btn-color, #00d4ff) 12%, transparent);
          transition: background 0.2s, box-shadow 0.2s;
          position: relative; overflow: hidden;
        }
        .modal-btn-primary:hover {
          background: color-mix(in srgb, var(--btn-color, #00d4ff) 22%, transparent);
          box-shadow: 0 0 18px color-mix(in srgb, var(--btn-color, #00d4ff) 45%, transparent);
        }
        .modal-btn-secondary {
          display: inline-flex; align-items: center; gap: 0.45rem;
          font-family: 'JetBrains Mono', monospace; font-size: 0.72rem;
          color: #64748b; border: 1px solid #1e293b;
          padding: 0.6rem 1.25rem; border-radius: 8px;
          text-decoration: none; background: transparent;
          transition: border-color 0.2s, color 0.2s;
        }
        .modal-btn-secondary:hover { border-color: #334155; color: #94a3b8; }

        .modal-close {
          position: absolute; top: 1.25rem; right: 1.25rem;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07);
          color: #64748b; width: 32px; height: 32px; border-radius: 50%;
          cursor: pointer; font-size: 0.72rem;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .modal-close:hover { background: rgba(255,255,255,0.09); color: #f1f5f9; transform: rotate(90deg) scale(1.1); }

        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section id="projects" className="projects-section">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div style={{ marginBottom: '2.5rem' }}>
              <p className="section-label">03 — Work</p>
              <h2 className="section-title">Featured Projects</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="filter-bar">
              {FILTERS.map(f => (
                <button
                  key={f}
                  className={`filter-btn${activeFilter === f ? ' active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >{f}</button>
              ))}
            </div>
          </Reveal>

          <div className="projects-grid">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}