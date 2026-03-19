/* eslint-disable no-unused-vars */
import { useState, useRef } from 'react'
import { Reveal } from '../hooks/useReveal'
import { sendEmail } from '../services/emailService'

// ── Floating Label Input ──────────────────────────────────────────────────────
function FloatingInput({ label, type = 'text', value, onChange, error, multiline = false, rows = 5 }) {
  const [focused, setFocused] = useState(false)
  const active = focused || value.length > 0

  const borderColor = error
    ? 'rgba(255,77,109,0.6)'
    : focused
    ? 'rgba(0,212,255,0.5)'
    : 'rgba(255,255,255,0.08)'

  const shadow = error
    ? '0 0 0 3px rgba(255,77,109,0.1)'
    : focused
    ? '0 0 0 3px rgba(0,212,255,0.08)'
    : 'none'

  const base = {
    width: '100%',
    background: focused ? 'rgba(0,212,255,0.02)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${borderColor}`,
    borderRadius: 10,
    outline: 'none',
    resize: 'none',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '0.92rem',
    color: '#e2e8f0',
    boxShadow: shadow,
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
    boxSizing: 'border-box',
    padding: multiline ? '1.6rem 1rem 0.75rem' : '1.5rem 1rem 0.55rem',
    animation: error ? 'shake 0.35s ease' : 'none',
  }

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <label style={{
        position: 'absolute',
        top: active ? (multiline ? '0.5rem' : '0.42rem') : '50%',
        left: '1rem',
        transform: (!active && !multiline) ? 'translateY(-50%)' : 'none',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: active ? '0.54rem' : '0.8rem',
        letterSpacing: active ? '1.5px' : '0',
        textTransform: active ? 'uppercase' : 'none',
        color: error ? 'rgba(255,77,109,0.8)' : focused ? 'rgba(0,212,255,0.8)' : 'rgba(100,116,139,0.8)',
        transition: 'all 0.22s cubic-bezier(0.23,1,0.32,1)',
        pointerEvents: 'none',
        zIndex: 1,
      }}>{label}</label>

      {multiline
        ? <textarea rows={rows} value={value} onChange={onChange}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            style={base} />
        : <input type={type} value={value} onChange={onChange}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            style={base} />
      }

      {error && (
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.58rem', color: 'rgba(255,77,109,0.9)',
          marginTop: '0.3rem', letterSpacing: '0.5px',
        }}>⚠ {error}</p>
      )}
    </div>
  )
}

// ── Social Card ───────────────────────────────────────────────────────────────
function SocialCard({ icon, label, value, href, color, delay = 0 }) {
  const [hovered, setHovered] = useState(false)
  return (
    <Reveal delay={delay} direction="right">
      <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            padding: '1.1rem 1.25rem',
            background: hovered ? `linear-gradient(135deg, ${color}09, rgba(255,255,255,0.02))` : 'rgba(255,255,255,0.02)',
            border: `1px solid ${hovered ? color + '30' : 'rgba(255,255,255,0.07)'}`,
            borderRadius: 12,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
            boxShadow: hovered ? `0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px ${color}18` : '0 2px 8px rgba(0,0,0,0.2)',
            transition: 'all 0.28s cubic-bezier(0.23,1,0.32,1)',
            cursor: 'none',
          }}
        >
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: hovered ? color + '18' : color + '0d',
            border: `1px solid ${color}25`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.15rem',
            transition: 'all 0.28s ease',
          }}>{icon}</div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '1.5px',
              color: 'rgba(71,85,105,0.9)', textTransform: 'uppercase',
              marginBottom: '0.2rem',
            }}>{label}</p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.88rem', fontWeight: 500,
              color: hovered ? color : 'rgba(148,163,184,0.9)',
              transition: 'color 0.25s ease',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{value}</p>
          </div>

          <div style={{
            fontSize: '0.75rem',
            color: hovered ? color + 'cc' : 'rgba(51,65,85,0.6)',
            transition: 'all 0.25s ease',
            transform: hovered ? 'translate(2px, -2px)' : 'none',
          }}>↗</div>
        </div>
      </a>
    </Reveal>
  )
}

// ── Error Fallback Banner ─────────────────────────────────────────────────────
function ErrorFallback() {
  const [copyHovered, setCopyHovered] = useState(false)
  const email = 'aanirudhch@gmail.com'

  const copyEmail = () => {
    navigator.clipboard.writeText(email).catch(() => {})
  }

  return (
    <div style={{
      padding: '1.5rem',
      background: 'rgba(251,191,36,0.04)',
      border: '1px solid rgba(251,191,36,0.18)',
      borderRadius: 14,
      marginTop: '1rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* top accent */}
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(251,191,36,0.4), transparent)' }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
        <span style={{ fontSize: '1.3rem', lineHeight: 1 }}>🔧</span>
        <div style={{ flex: 1 }}>
          <p style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '0.92rem', fontWeight: 700,
            color: 'rgba(251,191,36,0.9)',
            marginBottom: '0.4rem',
          }}>Mail service under maintenance</p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.82rem',
            color: 'rgba(100,116,139,0.85)',
            lineHeight: 1.6,
            marginBottom: '0.85rem',
          }}>
            The contact form is temporarily unavailable. You can reach me directly — I'll reply within 24 hours.
          </p>

          {/* Direct email pill */}
          <a
            href={`mailto:${email}`}
            style={{ textDecoration: 'none' }}
          >
            <div
              onMouseEnter={() => setCopyHovered(true)}
              onMouseLeave={() => setCopyHovered(false)}
              onClick={copyEmail}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.5rem 1rem',
                background: copyHovered ? 'rgba(251,191,36,0.12)' : 'rgba(251,191,36,0.06)',
                border: '1px solid rgba(251,191,36,0.25)',
                borderRadius: 8,
                cursor: 'pointer',
                transition: 'all 0.22s ease',
              }}
            >
              <span style={{ fontSize: '0.75rem' }}>📧</span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem', letterSpacing: '0.5px',
                color: 'rgba(251,191,36,0.85)',
              }}>{email}</span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.6rem',
                color: 'rgba(251,191,36,0.45)',
              }}>↗</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [btnHovered, setBtnHovered] = useState(false)

  const isValid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email) && form.message.trim().length >= 10

  const change = k => e => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors(er => ({ ...er, [k]: null }))
    // Reset error banner if user starts editing after failure
    if (status === 'error') setStatus('idle')
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const submit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setStatus('sending')

    try {
      // EmailJS expects a real <form> DOM ref OR a plain object.
      // sendEmail from emailService wraps emailjs.sendForm — if you pass a
      // DOM ref it uses sendForm; here we pass the plain object so the
      // service must use emailjs.send instead (see note below).
      await sendEmail(form)
      setStatus('success')
      setTimeout(() => {
        setStatus('idle')
        setForm({ name: '', email: '', message: '' })
      }, 4000)
    } catch (err) {
      // ── Log full error to console for debugging ──────────────────────────
      console.error('[Contact] EmailJS send failed:', err)
      console.error('[Contact] Error details:', {
        status: err?.status,
        text: err?.text,
        message: err?.message,
      })
      console.warn('[Contact] Check: VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_PUBLIC_KEY in .env')
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 3rem)',
      background: '#06090f',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle ambient blobs */}
      <div style={{ position: 'absolute', top: '0%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(0,212,255,0.018)', filter: 'blur(100px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(168,85,247,0.018)', filter: 'blur(90px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* ── Header ── */}
        <Reveal>
          <div style={{ maxWidth: 560, marginBottom: '3.5rem' }}>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem', letterSpacing: '4px',
              color: 'rgba(0,212,255,0.6)', textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}>08 — Connect</p>
            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800, lineHeight: 1.1,
              color: '#f1f5f9',
              marginBottom: '1rem',
              letterSpacing: '-0.5px',
            }}>Let's Work Together</h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.95rem',
              color: 'rgba(100,116,139,0.85)',
              lineHeight: 1.7,
              maxWidth: 440,
            }}>
              Open to internships, full-time roles, and interesting collaborations.
              I typically respond within 24 hours.
            </p>
          </div>
        </Reveal>

        {/* ── Main Grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr',
          gap: '2rem',
          alignItems: 'start',
        }}>

          {/* ── Left: Form ── */}
          <Reveal delay={0} direction="up">
            <div style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 18,
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              padding: '2.25rem',
              boxShadow: '0 16px 48px rgba(0,0,0,0.35)',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* Top accent */}
              <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)' }} />

              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '3.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{
                    width: 68, height: 68, borderRadius: '50%',
                    background: 'rgba(134,239,172,0.1)', border: '1px solid rgba(134,239,172,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
                    boxShadow: '0 0 32px rgba(134,239,172,0.15)',
                    animation: 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)',
                  }}>✓</div>
                  <div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'rgba(134,239,172,0.9)', marginBottom: '0.4rem' }}>Message Sent!</h3>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: 'rgba(100,116,139,0.8)' }}>I'll get back to you within 24 hours.</p>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ marginBottom: '0.25rem' }}>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: '#e2e8f0' }}>Send a Message</h3>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <FloatingInput label="Your Name" value={form.name} onChange={change('name')} error={errors.name} />
                    <FloatingInput label="Email Address" type="email" value={form.email} onChange={change('email')} error={errors.email} />
                  </div>

                  <FloatingInput label="Message" value={form.message} onChange={change('message')} error={errors.message} multiline rows={6} />

                  <button
                    onClick={submit}
                    disabled={status === 'sending'}
                    onMouseEnter={() => setBtnHovered(true)}
                    onMouseLeave={() => setBtnHovered(false)}
                    style={{
                      width: '100%', padding: '0.9rem 1.5rem',
                      background: isValid
                        ? btnHovered
                          ? 'linear-gradient(135deg, rgba(0,212,255,0.22), rgba(168,85,247,0.15))'
                          : 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.1))'
                        : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isValid ? 'rgba(0,212,255,0.35)' : 'rgba(255,255,255,0.06)'}`,
                      borderRadius: 10,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9rem', fontWeight: 600,
                      color: isValid ? 'rgba(0,212,255,0.95)' : 'rgba(71,85,105,0.7)',
                      cursor: !isValid || status === 'sending' ? 'not-allowed' : 'none',
                      transform: btnHovered && isValid ? 'scale(1.005)' : 'scale(1)',
                      boxShadow: btnHovered && isValid ? '0 4px 24px rgba(0,212,255,0.12)' : 'none',
                      transition: 'all 0.25s cubic-bezier(0.23,1,0.32,1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                    }}
                  >
                    {status === 'sending' ? (
                      <>
                        <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgba(0,212,255,0.25)', borderTopColor: 'rgba(0,212,255,0.9)', animation: 'spin 0.7s linear infinite' }} />
                        Sending...
                      </>
                    ) : (
                      <>Send Message {isValid && <span style={{ fontSize: '1rem', opacity: 0.7 }}>→</span>}</>
                    )}
                  </button>

                  {/* ── Error fallback banner ── */}
                  {status === 'error' && <ErrorFallback />}
                </div>
              )}
            </div>
          </Reveal>

          {/* ── Right: Cards ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <SocialCard icon="📧" label="Email" value="aanirudh@email.com" href="mailto:aanirudh@email.com" color="#00d4ff" delay={100} />
            <SocialCard icon="💼" label="LinkedIn" value="linkedin.com/in/aanirudh" href="https://linkedin.com" color="#a855f7" delay={175} />
            <SocialCard icon="🐙" label="GitHub" value="github.com/aanirudh" href="https://github.com" color="#e2e8f0" delay={250} />

            {/* Availability card */}
            <Reveal delay={325} direction="right">
              <div style={{
                padding: '1.1rem 1.25rem',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(134,239,172,0.15)',
                borderRadius: 12,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                display: 'flex', alignItems: 'center', gap: '0.85rem',
              }}>
                <div style={{ position: 'relative', width: 10, height: 10, flexShrink: 0 }}>
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(134,239,172,0.9)', boxShadow: '0 0 6px rgba(134,239,172,0.6)' }} />
                  <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '1px solid rgba(134,239,172,0.4)', animation: 'pulse1 2s ease-out infinite' }} />
                  <div style={{ position: 'absolute', inset: -8, borderRadius: '50%', border: '1px solid rgba(134,239,172,0.2)', animation: 'pulse1 2s ease-out 0.5s infinite' }} />
                </div>
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', letterSpacing: '1.5px', color: 'rgba(71,85,105,0.8)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Availability</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', fontWeight: 500, color: 'rgba(134,239,172,0.85)' }}>Open to Opportunities</p>
                </div>
              </div>
            </Reveal>

            {/* Response time */}
            <Reveal delay={400} direction="right">
              <div style={{
                padding: '1rem 1.25rem',
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 12,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', letterSpacing: '1.5px', color: 'rgba(51,65,85,0.9)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Avg Response</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: 'rgba(148,163,184,0.7)' }}>Within 24 hours</p>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.1rem', color: 'rgba(251,191,36,0.7)' }}>⚡</div>
              </div>
            </Reveal>

            {/* Location */}
            <Reveal delay={460} direction="right">
              <div style={{
                padding: '1rem 1.25rem',
                background: 'rgba(255,255,255,0.015)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 12,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.56rem', letterSpacing: '1.5px', color: 'rgba(51,65,85,0.9)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Location</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.88rem', color: 'rgba(148,163,184,0.7)' }}>Coimbatore Institute of Technology,Tamil Nadu, India</p>
                </div>
                <span style={{ fontSize: '1.1rem' }}>🇮🇳</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', letterSpacing: '2px', color: 'rgba(30,41,59,0.9)' }}>
            © 2025 AANIRUDH · BUILT WITH REACT + TAILWIND
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', letterSpacing: '2px', color: 'rgba(30,41,59,0.9)' }}>
            KL UNIVERSITY · B.TECH CSE AI&ML
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse1 { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.5);opacity:0} }
        @keyframes popIn { 0%{transform:scale(0) rotate(-5deg);opacity:0} 100%{transform:scale(1) rotate(0);opacity:1} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%,75%{transform:translateX(-5px)} 50%{transform:translateX(5px)} }
        @media (max-width: 860px) {
          #contact .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}