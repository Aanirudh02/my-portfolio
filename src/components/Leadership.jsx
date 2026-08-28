import { Landmark } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'

const POINTS = [
  'Managed and allocated a club budget of ₹50,000+ for annual fitness events and workshops',
  'Coordinated with 5+ departments to organize inter-college fitness competitions with 200+ participants',
  'Maintained transparent financial records and presented monthly reports to the club faculty advisor',
  'Led a team of 8 executive members, delegating responsibilities and ensuring timely execution of events',
  "Spearheaded the club's social media presence, growing Instagram following by 40% in one semester",
]

export default function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">07 — Lead</p>
          <h2 className="section-title">Leadership</h2>
        </Reveal>
        <Reveal delay={80}>
          <article className="card lead-card" style={{ marginTop: '1.5rem' }}>
            <span className="icon-btn" style={{ width: 56, height: 56, pointerEvents: 'none', flexShrink: 0 }}>
              <Landmark size={24} />
            </span>
            <div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 800 }}>Treasurer</h3>
                <span className="chip">Active</span>
              </div>
              <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 6 }}>Fit India Club — Coimbatore Institute of Technology</p>
              <ul>
                {POINTS.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
