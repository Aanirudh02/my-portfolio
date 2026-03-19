export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const links = ['home', 'projects', 'experience', 'hackathons', 'certifications', 'contact']

  return (
    <footer style={{
      background: '#04060c',
      borderTop: '1px solid rgba(0,212,255,0.08)',
      padding: '3rem clamp(1.5rem, 6vw, 5rem) 2rem',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* ── Top row ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1.2fr 1fr',
          gap: '2.5rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
        }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.15))',
                border: '1px solid rgba(0,212,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: '1rem', color: '#00d4ff',
                boxShadow: '0 0 12px rgba(0,212,255,0.15)',
              }}>A</div>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '1rem', color: '#f1f5f9' }}>Aanirudh</span>
            </div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.82rem', color: 'rgba(100,116,139,0.8)',
              lineHeight: 1.7, maxWidth: 260,
            }}>
              Full-Stack Developer · AI Engineer · MSc Software Systems at Coimbatore Institute of Technology
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6rem', letterSpacing: '3px',
              color: '#00d4ff', textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>Quick Links</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {links.map(id => (
                <button key={id} onClick={() => scrollTo(id)} style={{
                  background: 'none', border: 'none', cursor: 'none',
                  textAlign: 'left', padding: 0,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.85rem',
                  color: 'rgba(100,116,139,0.8)',
                  transition: 'color 0.2s',
                  textTransform: 'capitalize',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#00d4ff'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(100,116,139,0.8)'}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          {/* Get in Touch */}
          <div>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6rem', letterSpacing: '3px',
              color: '#00d4ff', textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>Get in Touch</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { icon: '📧', value: 'aanirudh@email.com' },
                { icon: '📍', value: 'Coimbatore Institute of Technology, Tamil Nadu, India' },
                { icon: '📞', value: '+91 70101 86524' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem' }}>{item.icon}</span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.82rem', color: 'rgba(100,116,139,0.8)',
                  }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.6rem', letterSpacing: '3px',
              color: '#00d4ff', textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>Connect</p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {[
                {
                  href: 'https://github.com/Aanirudh02', label: 'GitHub',
                  svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>,
                },
                {
                  href: 'https://www.linkedin.com/in/aanirudh-purushothaman/', label: 'LinkedIn',
                  svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                },
               /* {
                  href: 'https://twitter.com', label: 'Twitter',
                  svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                },
                {
                  href: 'https://instagram.com', label: 'Instagram',
                  svg: <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>,
                },*/
              ].map(({ href, label, svg }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  style={{
                    width: 36, height: 36, borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(71,85,105,0.9)',
                    transition: 'all 0.25s ease',
                    cursor: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#00d4ff'
                    e.currentTarget.style.borderColor = 'rgba(0,212,255,0.35)'
                    e.currentTarget.style.background = 'rgba(0,212,255,0.08)'
                    e.currentTarget.style.boxShadow = '0 0 12px rgba(0,212,255,0.15)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(71,85,105,0.9)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >{svg}</a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.04)',
          paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem',
        }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', letterSpacing: '2px', color: 'rgba(30,41,59,0.9)' }}>
            © 2025 AANIRUDH · ALL RIGHTS RESERVED
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.58rem', letterSpacing: '2px', color: 'rgba(30,41,59,0.9)' }}>
            BUILT WITH REACT + VITE + TAILWIND
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}