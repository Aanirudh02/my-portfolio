import { useState } from 'react'
import { PiTrophyDuotone, PiRocketLaunchDuotone, PiRankingDuotone, PiGlobeDuotone, PiAmbulanceDuotone, PiArrowSquareOutBold } from 'react-icons/pi'
import { FaGithub } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'
import techspringimg from '../assets/techspring.png'
import webcertificate from '../assets/webagentahckathon.png'
import meliniaCert from '../assets/meliniahackathon.png'

const ITEMS = [
  {
    id: 'techsprint',
    name: 'Tech Sprint — GDG CIT',
    tagline: 'AI-powered career guidance using the Google ecosystem',
    result: 'Top 20 Finalist',
    Icon: PiTrophyDuotone,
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
    Icon: PiRocketLaunchDuotone,
    tags: ['AI', 'Finalist'],
    built: ['Working on a real-world problem with business-impact focus'],
  },
  {
    id: 'hacktherank',
    name: 'HackTheRank',
    tagline: 'Final round ongoing',
    result: 'Rank 1044 / 2140',
    Icon: PiRankingDuotone,
    tags: ['Web'],
    built: ['Demonstrates strong problem-solving consistency'],
  },
  {
    id: 'webagent',
    name: 'Web Agent Hackathon',
    tagline: "Intellina'26",
    result: 'Top 25 / 338',
    Icon: PiGlobeDuotone,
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
    Icon: PiAmbulanceDuotone,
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
        <SectionHead num="06" kicker="Hackathons" title="Building under" script="pressure" />
        <div className="filter-row" role="group" aria-label="Filter hackathons">
          {FILTERS.map((f) => (
            <button key={f} className={`filter-btn${filter === f ? ' on' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="hack-grid">
          {list.map((h, i) => (
            <Reveal key={h.id} delay={(i % 2) * 70}>
              <article className="card project-card hack-card">
                <div className="top">
                  <span className="icon-tile"><h.Icon size={26} /></span>
                  <div>
                    <h3>{h.name}</h3>
                    <p className="tagline">{h.tagline}</p>
                  </div>
                </div>
                <div className="badges"><span className="chip result"><PiTrophyDuotone size={15} /> {h.result}</span></div>
                <ul>
                  {h.built.map((b) => <li key={b}>{b}</li>)}
                </ul>
                {h.tech && <div className="tech-pills">{h.tech.map((t) => <span key={t}>{t}</span>)}</div>}
                {h.certImg && (
                  <a className="hack-img-link" href={h.certImg} target="_blank" rel="noreferrer" aria-label={`Open ${h.name} certificate`}>
                    <img className="hack-img" src={h.certImg} alt={`${h.name} certificate`} loading="lazy" />
                    <span>View full <PiArrowSquareOutBold size={13} /></span>
                  </a>
                )}
                {(h.github || h.demo) && (
                  <div className="card-actions">
                    {h.github && <a className="btn btn-ghost btn-sm" href={h.github} target="_blank" rel="noreferrer"><FaGithub size={16} /> Code</a>}
                    {h.demo && <a className="btn btn-primary btn-sm" href={h.demo} target="_blank" rel="noreferrer">Live demo <PiArrowSquareOutBold size={15} /></a>}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
