import { Briefcase, FileBadge } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import certificatePDF from '../assets/pdf/certificate.pdf'

const contributions = [
  'Engineered and tested scalable RESTful APIs using Node.js & Express for seamless client-server communication',
  'Developed responsive React interfaces for dynamic user interactions and smooth UX',
  'Integrated MongoDB Atlas for efficient and scalable data management',
  'Performed API testing and debugging using Postman across development cycles',
  'Built a full-stack live application implementing authentication, CRUD operations, and API workflows',
  'Delivered a functional product demonstrating end-to-end full-stack development capabilities',
]

const techStack = ['React', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'REST APIs']

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">04 — Career</p>
          <h2 className="section-title">Experience</h2>
        </Reveal>

        <Reveal delay={80}>
          <article className="card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <span className="icon-btn" style={{ pointerEvents: 'none' }}><Briefcase size={18} /></span>
                <div>
                  <p className="section-kicker" style={{ marginBottom: 4 }}>Internship · Remote</p>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 800 }}>Full-Stack Developer Intern (MERN)</h3>
                  <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4 }}>Edu Tantr</p>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.78rem' }}>Aug 2025 — Nov 2025</p>
            </div>

            <ul className="timeline" style={{ paddingLeft: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {contributions.map((c) => <li key={c}>{c}</li>)}
            </ul>

            <div className="tech-pills" style={{ marginTop: '1.1rem' }}>
              {techStack.map((t) => <span key={t}>{t}</span>)}
            </div>

            <p style={{ color: 'var(--text-muted)', margin: '1.1rem 0 1rem', lineHeight: 1.7 }}>
              Delivered a fully functional <strong style={{ color: 'var(--text)' }}>multi-role platform</strong> with authentication, real-time workflows, and optimized API handling.
            </p>

            <button className="btn btn-ghost" type="button" onClick={() => window.open(certificatePDF, '_blank')}>
              <FileBadge size={18} /> Internship certificate
            </button>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
