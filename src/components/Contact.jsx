import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'
import { sendEmail } from '../services/emailService'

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

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">08 — Connect</p>
          <h2 className="section-title">Let&apos;s work together</h2>
          <p className="section-lead">Open to internships, full-time roles, and collaborations. I typically respond within 24 hours.</p>
        </Reveal>

        <div className="contact-grid" style={{ marginTop: '2rem' }}>
          <Reveal>
            <form className="card" style={{ padding: '1.4rem' }} onSubmit={submit}>
              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem' }}>Message sent</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <div className="form-grid">
                    <label className="field">
                      Your name
                      <input value={form.name} onChange={change('name')} autoComplete="name" />
                      {errors.name && <span className="err">{errors.name}</span>}
                    </label>
                    <label className="field">
                      Email address
                      <input type="email" value={form.email} onChange={change('email')} autoComplete="email" />
                      {errors.email && <span className="err">{errors.email}</span>}
                    </label>
                  </div>
                  <label className="field" style={{ marginTop: '1rem' }}>
                    Message
                    <textarea value={form.message} onChange={change('message')} />
                    {errors.message && <span className="err">{errors.message}</span>}
                  </label>
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'} style={{ width: '100%', marginTop: '1.1rem' }}>
                    <Send size={18} /> {status === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                  {status === 'error' && <p className="err" style={{ marginTop: 10 }}>Could not send. Please email me directly.</p>}
                </>
              )}
            </form>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a className="card side-link" href="mailto:aanirudhch@gmail.com">
              <Mail size={20} color="var(--accent)" />
              <div><strong>Email</strong><span>aanirudhch@gmail.com</span></div>
            </a>
            <a className="card side-link" href="https://www.linkedin.com/in/aanirudh-purushothaman/" target="_blank" rel="noreferrer">
              <FaLinkedin size={20} color="var(--accent)" />
              <div><strong>LinkedIn</strong><span>linkedin.com/in/aanirudh-purushothaman</span></div>
            </a>
            <a className="card side-link" href="https://github.com/Aanirudh02" target="_blank" rel="noreferrer">
              <FaGithub size={20} color="var(--accent)" />
              <div><strong>GitHub</strong><span>github.com/Aanirudh02</span></div>
            </a>
            <div className="card side-link">
              <MapPin size={20} color="var(--accent)" />
              <div><strong>Location</strong><span>Coimbatore, Tamil Nadu, India</span></div>
            </div>
            <div className="card" style={{ padding: '1rem 1.1rem' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Availability</p>
              <p style={{ fontWeight: 700, marginTop: 4, color: 'var(--ok)' }}>Open to opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
