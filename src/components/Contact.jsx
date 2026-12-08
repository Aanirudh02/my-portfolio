import { useState } from 'react'
import { PiEnvelopeSimpleDuotone, PiMapPinDuotone, PiPaperPlaneTiltDuotone, PiPhoneDuotone, PiCheckCircleDuotone } from 'react-icons/pi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'
import { sendEmail } from '../services/emailService'
import SectionHead from './SectionHead'
import { EMAIL, PHONE, GITHUB, LINKEDIN, LOCATION } from '../data/site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: null }))
    if (status === 'error') setStatus('idle')
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setStatus('sending')
    try {
      await sendEmail(form)
      setStatus('success')
      setTimeout(() => {
        setStatus('idle')
        setForm({ name: '', email: '', message: '' })
      }, 3500)
    } catch (err) {
      console.error('[Contact] EmailJS send failed:', err)
      setStatus('error')
    }
  }

  const links = [
    { href: `mailto:${EMAIL}`, Icon: PiEnvelopeSimpleDuotone, label: 'Email', value: EMAIL },
    { href: `tel:${PHONE.replace(/\s/g, '')}`, Icon: PiPhoneDuotone, label: 'Phone', value: PHONE },
    { href: LINKEDIN, Icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/aanirudh-purushothaman', ext: true },
    { href: GITHUB, Icon: FaGithub, label: 'GitHub', value: 'github.com/Aanirudh02', ext: true },
  ]

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <SectionHead
          num="09"
          kicker="Contact"
          title="Let's work"
          script="together"
          lead="Open to internships, full-time roles and collaborations. I usually reply within 24 hours."
        />

        <div className="contact-grid">
          <Reveal>
            <form className="card form-card" onSubmit={submit} noValidate>
              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }} role="status">
                  <PiCheckCircleDuotone size={44} color="var(--ok)" style={{ margin: '0 auto 0.6rem' }} />
                  <h3 style={{ fontSize: '1.3rem' }}>Message sent</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <div className="form-grid">
                    <label className="field">
                      Your name
                      <input value={form.name} onChange={change('name')} autoComplete="name" aria-invalid={!!errors.name} />
                      {errors.name && <span className="err">{errors.name}</span>}
                    </label>
                    <label className="field">
                      Email address
                      <input type="email" value={form.email} onChange={change('email')} autoComplete="email" aria-invalid={!!errors.email} />
                      {errors.email && <span className="err">{errors.email}</span>}
                    </label>
                  </div>
                  <label className="field" style={{ marginTop: '1rem' }}>
                    Message
                    <textarea value={form.message} onChange={change('message')} aria-invalid={!!errors.message} />
                    {errors.message && <span className="err">{errors.message}</span>}
                  </label>
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'} style={{ width: '100%', marginTop: '1.1rem' }}>
                    <PiPaperPlaneTiltDuotone size={19} /> {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                  {status === 'error' && <p className="err" style={{ marginTop: 10, color: 'var(--danger)', fontWeight: 600 }}>Could not send. Please email me directly at {EMAIL}.</p>}
                </>
              )}
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="side-list">
              {links.map(({ href, Icon, label, value, ext }) => (
                <a key={label} className="card side-link" href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  <span className="icon-tile"><Icon size={20} /></span>
                  <div><strong>{label}</strong><span>{value}</span></div>
                </a>
              ))}
              <div className="card side-link">
                <span className="icon-tile"><PiMapPinDuotone size={20} /></span>
                <div><strong>Location</strong><span>{LOCATION}</span></div>
              </div>
              <div className="avail">
                <small>Availability</small>
                <p><span className="dot-live" /> Open to opportunities</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
