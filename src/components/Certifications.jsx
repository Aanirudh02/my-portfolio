import { useState } from 'react'
import { PiCertificateDuotone, PiFilePdfDuotone, PiArrowSquareOutBold, PiEyeDuotone } from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'
import mernCert from '../assets/mern.jpg'
import sqlCert from '../assets/sql_mastery.jpg'
import linuxCert from '../assets/linux.jpg'
import deepCert from '../assets/pdf/deep.pdf'
import quantum1Cert from '../assets/pdf/quantum1.pdf'
import quantum2Cert from '../assets/pdf/quantum2.pdf'

const CERTS = [
  {
    id: 1,
    name: 'Quantum Business Foundations',
    issuer: 'Quantum Institute',
    date: '2026',
    category: 'aiml',
    asset: quantum1Cert,
    assetType: 'pdf',
    tags: ['Quantum', 'Algorithms', 'Qubits'],
    credlyLink: 'https://www.credly.com/badges/1dfbaa43-cecb-480a-b9d1-19d7181f1b11',
    points: ['Basics of quantum computing principles', 'Qubits, superposition and entanglement', 'Intro to quantum algorithms'],
  },
  {
    id: 2,
    name: 'Introduction to Quantum Information',
    issuer: 'Quantum Research Lab',
    date: '2026',
    category: 'aiml',
    asset: quantum2Cert,
    assetType: 'pdf',
    tags: ['Quantum Info', 'Measurement', 'States'],
    credlyLink: 'https://www.credly.com/badges/12217f7a-61ec-47fd-969b-3b461e5ad227',
    points: ['Quantum information theory basics', 'Measurement and quantum states', 'Future applications overview'],
  },
  {
    id: 3,
    name: 'Full Stack Development (MERN)',
    issuer: 'EDU TANTR',
    date: 'Aug – Nov 2025',
    category: 'webdev',
    asset: mernCert,
    assetType: 'image',
    tags: ['MongoDB', 'Express', 'React', 'Node'],
    points: ['Built full-stack apps using MongoDB, Express, React, Node', 'Developed REST APIs and dynamic UI components', 'Hands-on deployment and project structuring'],
  },
  {
    id: 4,
    name: 'Introduction to Deep Learning',
    issuer: 'Great Learning',
    date: '2025',
    category: 'aiml',
    asset: deepCert,
    assetType: 'pdf',
    tags: ['Deep Learning', 'TensorFlow', 'Keras'],
    points: ['Neural networks fundamentals and architecture', 'Model training, evaluation and tuning', 'Intro to TensorFlow / Keras'],
  },
  {
    id: 5,
    name: 'Linux Command Line Workshop',
    issuer: 'FOSS CIT',
    date: '2024',
    category: 'systems',
    asset: linuxCert,
    assetType: 'image',
    tags: ['Linux', 'Shell', 'DevOps'],
    points: ['Linux commands and shell scripting', 'File system navigation, permissions and processes', 'Developer environment setup'],
  },
  {
    id: 6,
    name: 'SQL Mastery',
    issuer: 'Datalytics, CIT',
    date: '2024',
    category: 'systems',
    asset: sqlCert,
    assetType: 'image',
    tags: ['SQL', 'Analytics', 'Database'],
    points: ['Advanced SQL queries, joins and subqueries', 'Query optimisation techniques', 'Data analysis and reporting use cases'],
  },
]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'webdev', label: 'Web Dev' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'systems', label: 'Systems' },
]

export default function Certifications() {
  const [filter, setFilter] = useState('all')
  const list = filter === 'all' ? CERTS : CERTS.filter((c) => c.category === filter)

  return (
    <section id="certifications" className="section">
      <div className="wrap">
        <SectionHead num="07" kicker="Certifications" title="Always" script="learning" />
        <div className="filter-row" role="group" aria-label="Filter certifications">
          {FILTERS.map((f) => (
            <button key={f.id} className={`filter-btn${filter === f.id ? ' on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <div className="cert-grid">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 70} style={{ height: '100%' }}>
              <article className="card project-card">
                {c.assetType === 'image' ? (
                  <img className="cert-thumb" src={c.asset} alt={`${c.name} certificate`} loading="lazy" />
                ) : (
                  <div className="cert-thumb pdf"><PiFilePdfDuotone size={44} /></div>
                )}
                <div className="top">
                  <span className="icon-tile" style={{ width: 40, height: 40, borderRadius: 12 }}><PiCertificateDuotone size={22} /></span>
                  <div>
                    <h3>{c.name}</h3>
                    <p className="tagline">{c.issuer} · {c.date}</p>
                  </div>
                </div>
                <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="tech-pills">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="card-actions">
                  <a className="btn btn-ghost btn-sm" href={c.asset} target="_blank" rel="noreferrer"><PiEyeDuotone size={17} /> View certificate</a>
                  {c.credlyLink && (
                    <a className="btn btn-primary btn-sm" href={c.credlyLink} target="_blank" rel="noreferrer">Credly badge <PiArrowSquareOutBold size={15} /></a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
