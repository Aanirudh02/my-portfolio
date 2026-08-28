import { useEffect, useState } from 'react'
import { Download, GraduationCap, Mail } from 'lucide-react'
import meImg from '../assets/me.jpg'
import collegeImg from '../assets/college.png'
import resumePDF from '../assets/pdf/resume.pdf'

const ROLES = ['AI Engineer', 'Full-Stack Developer', 'ML Enthusiast']

function TypingRole() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = ROLES[roleIdx]
    let timeout
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 58)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else if (displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 32)
    } else {
      timeout = setTimeout(() => {
        setRoleIdx((i) => (i + 1) % ROLES.length)
        setTyping(true)
      }, 180)
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  return (
    <span>
      {displayed}
      <span style={{ color: 'var(--accent)' }}>|</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero-grid">
        <div>
          <p className="section-kicker">Hello —</p>
          <h1 className="hero-name">I&apos;m <em>Aanirudh</em></h1>
          <h2 className="hero-role"><TypingRole /></h2>
          <p className="hero-copy">
            Building intelligent systems where code meets creativity. Passionate about turning complex problems into elegant digital solutions.
          </p>
          <div className="cta-row" style={{ marginBottom: '1rem' }}>
            {['React', 'Python', 'LLMs', 'FastAPI', 'ML', 'TypeScript'].map((s) => (
              <span className="chip" key={s}>{s}</span>
            ))}
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href={resumePDF} download="Aanirudh_Resume.pdf">
              <Download size={18} /> Resume
            </a>
            <button className="btn btn-ghost" type="button" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <Mail size={18} /> Contact Me
            </button>
          </div>
          <div className="card college-card" style={{ marginTop: '0.4rem' }}>
            <img src={collegeImg} alt="Coimbatore Institute of Technology" />
            <div>
              <strong style={{ fontFamily: 'Syne, sans-serif' }}>Coimbatore Institute of Technology</strong>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 2 }}>M.Sc Software Systems · 5 Years Integrated</p>
            </div>
          </div>
        </div>

        <div className="profile-wrap">
          <img className="profile-photo" src={meImg} alt="Aanirudh" />
          <p className="chip" style={{ gap: '0.4rem' }}>
            <GraduationCap size={16} />
            CIT · M.Sc Software Systems
          </p>
        </div>
      </div>
    </section>
  )
}
