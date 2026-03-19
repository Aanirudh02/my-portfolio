import { Reveal } from '../hooks/useReveal'

export default function Leadership() {
  return (
    <section id="leadership" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 6vw, 6rem)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Reveal>
          <div style={{ marginBottom: '3rem' }}>
            <p className="section-label">07 — Lead</p>
            <h2 className="section-title">Leadership & Responsibilities</h2>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="glass-card" style={{ borderRadius: '16px', padding: '2.5rem', border: '1px solid #a855f722', background: 'linear-gradient(135deg, #a855f706, #00d4ff04)', display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'linear-gradient(135deg, #a855f722, #00d4ff11)', border: '1px solid #a855f733', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', flexShrink: 0, boxShadow: '0 0 30px #a855f71a' }}>
              💪
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.3rem', fontWeight: 700, color: '#f1f5f9' }}>Treasurer</h3>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: '#a855f7', border: '1px solid #a855f733', padding: '3px 10px', borderRadius: 100, background: '#a855f710' }}>Active</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem', color: '#a855f7', marginBottom: '1rem' }}>Fit India Club — Coimbatore Institute of Technology</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {[
                  'Managed and allocated a club budget of ₹50,000+ for annual fitness events and workshops',
                  'Coordinated with 5+ departments to organize inter-college fitness competitions with 200+ participants',
                  'Maintained transparent financial records and presented monthly reports to club faculty advisor',
                  'Led a team of 8 executive members, delegating responsibilities and ensuring timely execution of events',
                  "Spearheaded the club's social media presence, growing Instagram following by 40% in one semester",
                ].map((r, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                    <span style={{ color: '#a855f7', fontSize: '0.75rem', marginTop: '0.1rem' }}>▸</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.87rem', color: '#64748b', lineHeight: 1.7 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}