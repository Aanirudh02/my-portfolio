import { Mail, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '0.7rem' }}>
              <span className="brand-mark">AA</span>
              <span className="brand-name">Aanirudh</span>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 280 }}>
              Full-Stack Developer · AI Engineer · MSc Software Systems at Coimbatore Institute of Technology
            </p>
          </div>
          <div>
            <h4>Quick links</h4>
            {LINKS.map((l) => (
              <button key={l.id} type="button" onClick={() => scrollTo(l.id)}>{l.label}</button>
            ))}
          </div>
          <div>
            <h4>Get in touch</h4>
            <p style={{ display: 'flex', gap: 8, alignItems: 'flex-start', color: 'var(--text-muted)', marginBottom: 8 }}>
              <Mail size={16} /> aanirudhch@gmail.com
            </p>
            <p style={{ display: 'flex', gap: 8, alignItems: 'flex-start', color: 'var(--text-muted)', marginBottom: 8 }}>
              <MapPin size={16} /> Coimbatore Institute of Technology, Tamil Nadu, India
            </p>
            <p style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--text-muted)' }}>
              <Phone size={16} /> +91 70101 86524
            </p>
          </div>
          <div>
            <h4>Connect</h4>
            <div style={{ display: 'flex', gap: 8 }}>
              <a className="icon-btn" href="https://github.com/Aanirudh02" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={18} /></a>
              <a className="icon-btn" href="https://www.linkedin.com/in/aanirudh-purushothaman/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={18} /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Aanirudh · All rights reserved</p>
          <p>CIT · M.Sc Software Systems</p>
        </div>
      </div>
    </footer>
  )
}
