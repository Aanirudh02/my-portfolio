import { PiEnvelopeSimpleDuotone, PiMapPinDuotone, PiPhoneDuotone, PiDownloadSimpleBold } from 'react-icons/pi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { EMAIL, PHONE, GITHUB, LINKEDIN, NAV_LINKS, RESUME, RESUME_NAME } from '../data/site'

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="brand-name" style={{ fontSize: '2.4rem', marginBottom: '0.5rem' }}>Aanirudh</div>
            <p style={{ lineHeight: 1.7, maxWidth: 300 }}>
              Full-stack developer · M.Sc. Software Systems at Coimbatore Institute of Technology
            </p>
            <a className="btn btn-ghost btn-sm" href={RESUME} download={RESUME_NAME} style={{ marginTop: '1rem' }}>
              <PiDownloadSimpleBold size={16} /> Resume
            </a>
          </div>
          <div>
            <h4>Quick links</h4>
            <div className="footer-links">
              {NAV_LINKS.map((l) => (
                <button key={l.id} type="button" onClick={() => scrollTo(l.id)}>{l.label}</button>
              ))}
            </div>
          </div>
          <div className="footer-contact">
            <h4>Get in touch</h4>
            <p><PiEnvelopeSimpleDuotone size={17} /> <a href={`mailto:${EMAIL}`} style={{ textDecoration: 'none' }}>{EMAIL}</a></p>
            <p><PiPhoneDuotone size={17} /> <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={{ textDecoration: 'none' }}>{PHONE}</a></p>
            <p><PiMapPinDuotone size={17} /> Coimbatore, Tamil Nadu, India</p>
          </div>
          <div>
            <h4>Connect</h4>
            <div style={{ display: 'flex', gap: 8 }}>
              <a className="icon-btn" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={18} /></a>
              <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={18} /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Aanirudh P · All rights reserved</p>
          <p>Made with care in Coimbatore</p>
        </div>
      </div>
    </footer>
  )
}
