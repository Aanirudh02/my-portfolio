import { useEffect, useState } from 'react'
import { PiListBold, PiMoonStarsDuotone, PiSunDuotone, PiXBold } from 'react-icons/pi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useTheme } from '../hooks/useTheme'
import { GITHUB, LINKEDIN, NAV_LINKS } from '../data/site'
import profileImg from '../assets/profile.jpg'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? window.scrollY / total : 0)

      let current = 'home'
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    scrollTo(id)
    setOpen(false)
  }

  return (
    <>
      <div className="progress-top" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></div>
      <header className={`site-nav${scrolled || open ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); go('home') }}>
            <img className="brand-photo" src={profileImg} alt="" />
            <span className="brand-name">Aanirudh</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <button key={l.id} className={active === l.id ? 'active' : ''} onClick={() => go(l.id)}>
                {l.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="icon-btn icon-desktop" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub size={18} />
            </a>
            <a className="icon-btn icon-desktop" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={18} />
            </a>
            <button
              className="icon-btn"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <PiSunDuotone size={20} /> : <PiMoonStarsDuotone size={20} />}
            </button>
            <button className="icon-btn menu-toggle" type="button" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open}>
              {open ? <PiXBold size={18} /> : <PiListBold size={18} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer${open ? ' open' : ''}`}>
          {NAV_LINKS.map((l) => (
            <button key={l.id} className={active === l.id ? 'active' : ''} onClick={() => go(l.id)}>{l.label}</button>
          ))}
        </div>
      </header>
    </>
  )
}
