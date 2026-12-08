import { PiBankDuotone, PiCalendarDuotone } from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'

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
        <SectionHead num="08" kicker="Leadership" title="Beyond the" script="code" />
        <Reveal>
          <article className="card lead-card">
            <span className="icon-tile" style={{ width: 56, height: 56 }}><PiBankDuotone size={28} /></span>
            <div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <h3>Treasurer</h3>
                <span className="chip"><PiCalendarDuotone size={15} /> 2025 – Present</span>
              </div>
              <p className="org">FIT INDIA Club, Coimbatore Institute of Technology</p>
              <p className="summary">
                I manage the club&apos;s budget, expense tracking and event finances for events with 100+ participants,
                working with a cross-functional student committee to plan and account for every event&apos;s spending.
              </p>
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
