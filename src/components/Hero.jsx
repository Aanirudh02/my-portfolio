import { useEffect, useState } from 'react'
import { PiDownloadSimpleBold, PiEnvelopeSimpleDuotone } from 'react-icons/pi'
// Profile photo: replace src/assets/profile.jpg to change it (your old photos stay in me.jpg, me2.jpg, me3.jpg).
import profileImg from '../assets/profile.jpg'
import collegeImg from '../assets/college.png'
import { RESUME, RESUME_NAME } from '../data/site'

const ROLES = ['Full-Stack Developer', 'Software Developer']
const CHIPS = ['Laravel', 'Frappe / ERPNext', 'Python', 'React', 'Vue.js', 'PostgreSQL']

function TypingRole() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = ROLES[roleIdx]
    let timeout
    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else if (displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 32)
    } else {
      timeout = setTimeout(() => {
        setRoleIdx((i) => (i + 1) % ROLES.length)
        setTyping(true)
      }, 200)
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIdx])

  return (
    <span aria-label={ROLES.join(', ')}>
      <span className="typed" aria-hidden="true">{displayed}</span>
      <span className="caret" aria-hidden="true">|</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero-grid">
        <div>
          <p className="hero-hello">Hello, I&apos;m</p>
          <h1 className="hero-name">Aanirudh P</h1>
          <p className="hero-role">I&apos;m a <TypingRole /></p>
          <p className="hero-copy">
            An enthusiastic software student and full-stack developer, looking for job opportunities. I have six months of
            internship experience building a Laravel IoT SaaS platform, a large Frappe/ERPNext ERP and a Flutter app, and I
            love building products people use every day.
          </p>
          <div className="chip-row">
            {CHIPS.map((s) => <span className="chip" key={s}>{s}</span>)}
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href={RESUME} download={RESUME_NAME}>
              <PiDownloadSimpleBold size={18} /> Download resume
            </a>
            <button className="btn btn-ghost" type="button" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <PiEnvelopeSimpleDuotone size={19} /> Contact me
            </button>
          </div>

          <div className="panel" role="list" aria-label="Highlights">
            <div role="listitem"><b>6 months</b><span>internship at IMIK Technologies</span></div>
            <div role="listitem"><b>28k → 500</b><span>SQL queries per price review</span></div>
            <div role="listitem"><b>8.02</b><span>CGPA at CIT</span></div>
          </div>
        </div>

        <div className="profile-wrap">
          <div className="profile-ring">
            <img className="profile-photo" src={profileImg} alt="Aanirudh P" width="720" height="720" />
          </div>
          <span className="profile-badge b2"><span className="dot-live" /> Open to work</span>
          <span className="profile-badge b1">
            <img src={collegeImg} alt="" style={{ width: 22, height: 22, borderRadius: 6, objectFit: 'cover' }} />
            CIT · M.Sc. Software Systems
          </span>
        </div>
      </div>
    </section>
  )
}
