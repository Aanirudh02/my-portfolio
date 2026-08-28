import { useState } from 'react'
import { ExternalLink, PawPrint, ShoppingBag, Brain, HeartHandshake, Store, CreditCard, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'

const projects = [
  {
    id: 1,
    title: 'Pet Care Management System',
    tagline: 'Multi-service platform for the pet care ecosystem',
    Icon: PawPrint,
    category: 'Full Stack',
    highlights: [
      'Built full-stack platform for vet consultation, trainer booking & grooming',
      'Integrated real-time chat using Redis for instant communication',
      'Scaled media handling with Cloudinary (100+ requests supported)',
    ],
    tech: ['Django', 'PostgreSQL', 'Redis', 'Cloudinary'],
    github: 'https://github.com/Aanirudh02/PetHub',
  },
  {
    id: 2,
    title: 'Multi-Role E-Commerce Platform',
    tagline: 'Role-based product and delivery management',
    Icon: ShoppingBag,
    category: 'Full Stack',
    highlights: [
      'Designed system with seller, customer & delivery roles',
      'Implemented JWT authentication & real-time order tracking',
      'Managed 100+ product listings and order workflows',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/DIVAKAR-0110/Ecommerce-website--Edu-tantr',
  },
  {
    id: 3,
    title: 'Smart Animal Health',
    tagline: 'AI-powered pet disease prediction',
    Icon: Brain,
    category: 'AI/ML',
    highlights: [
      'Built CNN-based image classifier for disease detection',
      'Developed symptom-based ML model for prediction',
      'Integrated medicine recommendation system',
    ],
    tech: ['Python', 'Flask', 'TensorFlow', 'Scikit-learn'],
    github: 'https://github.com/Dharaneesh017/Pet-Disease-Predictor',
  },
  {
    id: 4,
    title: 'Online Counseling Platform',
    tagline: 'Anonymous mental health support ecosystem',
    Icon: HeartHandshake,
    category: 'Full Stack',
    highlights: [
      'Multi-role system: user, listener & consultant',
      'Anonymous posting & real-time interaction',
      'Community-driven problem solving',
    ],
    tech: ['React', 'Django'],
    github: 'https://github.com/Aanirudh02/Consultation',
  },
  {
    id: 5,
    title: 'Supermarket Billing System',
    tagline: 'Desktop inventory and billing solution',
    Icon: Store,
    category: 'System',
    highlights: [
      'Managed 200+ product inventory',
      'Automated invoice generation',
      'Role-based secure login system',
    ],
    tech: ['Java', 'JavaFX', 'MySQL'],
    github: 'https://github.com/Aanirudh02/Super-Market-Billing-System',
  },
  {
    id: 6,
    title: 'Payment Simulation System',
    tagline: 'Simulated real-world payment workflows',
    Icon: CreditCard,
    category: 'Web',
    highlights: [
      'Implemented UPI, card & net banking flows',
      'Built secure validation & transaction logic',
      'Designed a smooth user payment experience',
    ],
    tech: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/DhanujaKumar/Simulation-of-Online-Payment-System',
  },
]

const FILTERS = ['All', 'Full Stack', 'AI/ML', 'Web', 'System']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">03 — Work</p>
          <h2 className="section-title">Selected projects</h2>
        </Reveal>

        <div className="filter-row">
          {FILTERS.map((f) => (
            <button key={f} className={`filter-btn${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="project-grid">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 50}>
              <article className="card project-card">
                <p.Icon size={26} color="var(--accent)" strokeWidth={2} />
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
                <div className="tech-pills">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="card-actions">
                  <a className="icon-btn" href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} GitHub`}>
                    <FaGithub size={18} />
                  </a>
                  <button className="btn btn-ghost" type="button" onClick={() => setOpen(p)} style={{ minHeight: 42, padding: '0.4rem 0.9rem' }}>
                    Details
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)} role="presentation">
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={open.title}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
              <h3 className="section-title" style={{ marginBottom: 0, fontSize: '1.45rem' }}>{open.title}</h3>
              <button className="icon-btn" type="button" onClick={() => setOpen(null)} aria-label="Close"><X size={18} /></button>
            </div>
            <p style={{ color: 'var(--text-muted)', margin: '0.6rem 0 1rem' }}>{open.tagline}</p>
            <ul style={{ paddingLeft: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
              {open.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="tech-pills" style={{ marginBottom: '1rem' }}>{open.tech.map((t) => <span key={t}>{t}</span>)}</div>
            <a className="btn btn-primary" href={open.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} /> View repository <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
