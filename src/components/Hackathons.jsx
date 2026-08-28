import { useState } from 'react'
import { ExternalLink, Trophy, Rocket, ChartColumn, Globe, Ambulance } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'
import techspringimg from '../assets/techspring.png'
import webcertificate from '../assets/webagentahckathon.png'
import meliniaCert from '../assets/meliniahackathon.png'

const ITEMS = [
  {
    id: 'techsprint',
    name: 'Tech Sprint — GDG CIT',
    tagline: 'AI-powered career guidance using the Google ecosystem',
    result: 'Top 20 Finalist',
    Icon: Trophy,
    tags: ['AI', 'Finalist'],
    tech: ['Firebase', 'Firestore', 'Google Auth', 'Cloudinary', 'Nodemailer'],
    demo: 'https://career-guidance-eef4b.web.app/',
    github: 'https://github.com/Aanirudh02/CareerGudiance',
    certImg: techspringimg,
    built: [
      'Personalized profile analysis system',
      'GitHub-based skill evaluation',
      'AI-powered course & certification recommendations',
      'Quiz-based feedback loop for continuous improvement',
    ],
  },
  {
    id: 'etgenai',
    name: 'ET Gen AI Hackathon',
    tagline: 'National-scale GenAI innovation challenge',
    result: 'Round 2 · 6,549 / 50,000+',
    Icon: Rocket,
    tags: ['AI', 'Finalist'],
    built: ['Working on a real-world problem with business-impact focus'],
  },
  {
    id: 'hacktherank',
    name: 'HackTheRank',
    tagline: 'Final round ongoing',
    result: 'Rank 1044 / 2140',
    Icon: ChartColumn,
    tags: ['Web'],
    built: ['Demonstrates strong problem-solving consistency'],
  },
  {
    id: 'webagent',
    name: 'Web Agent Hackathon',
    tagline: "Intellina'26",
    result: 'Top 25 / 338',
    Icon: Globe,
    tags: ['Web', 'AI', 'Finalist'],
    certImg: webcertificate,
    built: [
      'Top 25 finalist out of 338 participants',
      'Designed a concept for a web-based intelligent agent',
      'Focused on system flow and interaction design',
    ],
  },
  {
    id: 'melinia',
    name: 'Melinia Hackathon',
    tagline: 'Ambulance emergency response prototype',
    result: 'Participant',
    Icon: Ambulance,
    tags: ['Web'],
    certImg: meliniaCert,
    built: [
      'Built an ambulance emergency response prototype',
      'Focused on a location-based alert system',
      'Explored real-time emergency UX flow',
    ],
  },
]

const FILTERS = ['All', 'AI', 'Web', 'Finalist']

export default function Hackathons() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? ITEMS : ITEMS.filter((h) => h.tags.includes(filter))

  return (
    <section id="hackathons" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">05 — Compete</p>
          <h2 className="section-title">Hackathons</h2>
        </Reveal>
        <div className="filter-row">
          {FILTERS.map((f) => (
            <button key={f} className={`filter-btn${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="hack-grid">
          {list.map((h, i) => (
            <Reveal key={h.id} delay={i * 50}>
              <article className="card project-card">
                <h.Icon size={26} color="var(--accent)" />
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <h3>{h.name}</h3>
                  <span className="chip">{h.result}</span>
                </div>
                <p>{h.tagline}</p>
                <ul style={{ paddingLeft: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.9rem' }}>
                  {h.built.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {h.tech && <div className="tech-pills">{h.tech.map((t) => <span key={t}>{t}</span>)}</div>}
                {h.certImg && (
                  <img src={h.certImg} alt={`${h.name} certificate`} style={{ width: '100%', borderRadius: 10, marginTop: 8, border: '1px solid var(--border)' }} />
                )}
                <div className="card-actions">
                  {h.github && <a className="icon-btn" href={h.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={18} /></a>}
                  {h.demo && <a className="icon-btn" href={h.demo} target="_blank" rel="noreferrer" aria-label="Live demo"><ExternalLink size={18} /></a>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
