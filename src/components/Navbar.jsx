import { useState, useEffect, useRef, useCallback } from 'react'

const NAV_LINKS = [
  { label: 'Home',         id: 'home' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Experience',   id: 'experience' },
  { label: 'Hackathons',   id: 'hackathons' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',      id: 'contact' },
]

function MagneticLink({ children, onClick, isActive }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.35
    const dy = (e.clientY - cy) * 0.35
    setPos({ x: dx, y: dy })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovered(false)
    setPos({ x: 0, y: 0 })
  }, [])

  return (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        background: 'none',
        border: 'none',
        cursor: 'none',
        padding: '0.4rem 0.75rem',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.68rem',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: isActive ? '#00d4ff' : hovered ? '#e2e8f0' : '#64748b',
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), color 0.3s ease',
        zIndex: 2,
      }}
    >
      {children}
      {/* underline glow */}
      <span style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        height: 1, width: isActive || hovered ? '80%' : '0%',
        background: '#00d4ff',
        boxShadow: '0 0 8px #00d4ff',
        transition: 'width 0.3s ease',
        borderRadius: 1,
      }} />
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('home')
  const [mouseX, setMouseX] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
      setScrolled(scrollTop > 40)

      // Active section detection
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id)
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveId(NAV_LINKS[i].id)
          break
        }
      }
    }

    const onMouseMove = (e) => {
      setMouseX((e.clientX / window.innerWidth - 0.5) * 8)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouseMove)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      {/* ── Scroll Progress Bar ── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 2,
        zIndex: 10000, pointerEvents: 'none',
        background: '#ffffff06',
      }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #00d4ff, #a855f7, #ff2bd6)',
          boxShadow: '0 0 10px #00d4ff, 0 0 20px #a855f766',
          transition: 'width 0.1s linear',
          borderRadius: '0 2px 2px 0',
        }} />
        {/* glowing head */}
        <div style={{
          position: 'absolute', top: '50%', left: `${progress}%`,
          transform: 'translate(-50%, -50%)',
          width: 6, height: 6, borderRadius: '50%',
          background: '#00d4ff',
          boxShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff',
          opacity: progress > 1 && progress < 99 ? 1 : 0,
          transition: 'left 0.1s linear, opacity 0.3s',
        }} />
      </div>

      {/* ── Navbar ── */}
      <nav style={{
        position: 'fixed', top: 2, left: 0, right: 0,
        zIndex: 9999,
        transform: `translateX(${mouseX}px)`,
        transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
      }}>
        <div style={{
          margin: '0 auto',
          maxWidth: 1280,
          padding: '0 clamp(1rem, 4vw, 2rem)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            height: 58,
            background: scrolled
              ? 'linear-gradient(135deg, rgba(6,9,15,0.85), rgba(10,22,40,0.80))'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
            border: scrolled ? '1px solid rgba(0,212,255,0.08)' : '1px solid transparent',
            borderRadius: scrolled ? 14 : 0,
            padding: '0 1.5rem',
            boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4), 0 0 1px rgba(0,212,255,0.1) inset' : 'none',
            transition: 'all 0.5s cubic-bezier(0.23,1,0.32,1)',
            marginTop: scrolled ? '0.5rem' : 0,
          }}>

            {/* Logo */}
            <button
              onClick={() => scrollTo('home')}
              style={{
                background: 'none', border: 'none', cursor: 'none',
                display: 'flex', alignItems: 'center', gap: '0.5rem',
              }}
            >
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, #00d4ff22, #a855f722)',
                border: '1px solid #00d4ff44',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800, fontSize: '0.9rem',
                color: '#00d4ff',
                boxShadow: '0 0 12px #00d4ff22',
                transition: 'box-shadow 0.3s',
              }}>A</div>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.65rem', letterSpacing: '2px',
                color: '#334155',
              }}>Aanirudh</span>
            </button>

            {/* Desktop nav */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              className="nav-desktop">
              {NAV_LINKS.map(link => (
                <MagneticLink
                  key={link.id}
                  isActive={activeId === link.id}
                  onClick={() => scrollTo(link.id)}
                >
                  {link.label}
                </MagneticLink>
              ))}
            </div>

            {/* Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {[
                {
                  href: 'https://github.com/Aanirudh02',
                  label: 'GitHub',
                  svg: <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>,
                },
                {
                  href: 'https://www.linkedin.com/in/aanirudh-purushothaman/',
                  label: 'LinkedIn',
                  svg: <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                },
              ].map(({ href, label, svg }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  style={{
                    width: 34, height: 34, borderRadius: 8,
                    border: '1px solid #ffffff0d',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#475569',
                    background: '#ffffff04',
                    transition: 'all 0.25s ease',
                    cursor: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#00d4ff'
                    e.currentTarget.style.borderColor = '#00d4ff44'
                    e.currentTarget.style.boxShadow = '0 0 14px #00d4ff33'
                    e.currentTarget.style.background = '#00d4ff0a'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = '#475569'
                    e.currentTarget.style.borderColor = '#ffffff0d'
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.background = '#ffffff04'
                  }}
                >
                  {svg}
                </a>
              ))}

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(o => !o)}
                className="nav-hamburger"
                style={{
                  background: 'none', border: '1px solid #ffffff0d',
                  borderRadius: 8, width: 34, height: 34,
                  display: 'none', alignItems: 'center', justifyContent: 'center',
                  cursor: 'none', color: '#64748b',
                  flexDirection: 'column', gap: 4, padding: '8px',
                }}
              >
                {[0,1,2].map(i => (
                  <span key={i} style={{
                    display: 'block', height: 1, borderRadius: 1,
                    background: mobileOpen ? '#00d4ff' : '#64748b',
                    width: i === 1 ? '60%' : '100%',
                    transition: 'all 0.3s',
                  }} />
                ))}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {mobileOpen && (
            <div style={{
              marginTop: 8,
              background: 'rgba(6,9,15,0.95)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(0,212,255,0.1)',
              borderRadius: 12,
              padding: '1rem',
              display: 'flex', flexDirection: 'column', gap: '0.25rem',
            }}>
              {NAV_LINKS.map(link => (
                <button key={link.id} onClick={() => scrollTo(link.id)}
                  style={{
                    background: activeId === link.id ? '#00d4ff0a' : 'none',
                    border: 'none', borderRadius: 8,
                    padding: '0.65rem 1rem', textAlign: 'left',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase',
                    color: activeId === link.id ? '#00d4ff' : '#64748b',
                    cursor: 'none',
                  }}>
                  {link.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}