import { useEffect, useState } from 'react'
import {
  PiWalletDuotone, PiChartLineUpDuotone, PiPawPrintDuotone, PiStorefrontDuotone, PiShoppingBagDuotone,
  PiBrainDuotone, PiHandHeartDuotone, PiCreditCardDuotone, PiCloudCheckDuotone, PiShieldCheckDuotone,
  PiArrowUpRightBold, PiXBold, PiStarDuotone, PiUsersThreeDuotone, PiChartBarDuotone, PiScalesDuotone,
  PiHandshakeDuotone, PiReceiptDuotone, PiNotePencilDuotone, PiCodeDuotone,
} from 'react-icons/pi'
import { FaGithub } from 'react-icons/fa'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'

const projects = [
  {
    id: 'expensehub',
    featured: true,
    title: 'ExpenseHub',
    tagline: 'Personal Finance & Shared Expense Tracker for my family',
    Icon: PiWalletDuotone,
    category: 'Full Stack',
    badges: [
      { label: 'Deployed · Render + Supabase', Icon: PiCloudCheckDuotone, live: true },
      { label: 'Dynamic role-based access', Icon: PiShieldCheckDuotone },
    ],
    summary:
      'A full-stack finance platform I built for my own family and use every day. As a college student I\u2019m the Admin: family members get their own accounts with roles I define, and every day-to-day money task lives in one place.',
    features: [
      { Icon: PiShieldCheckDuotone, title: 'Role-based access, dynamic permissions', text: 'I\u2019m the Admin. I create roles such as Viewer, Editor or a custom one, tick view / create / edit / delete for each module, and create accounts for family members. Middleware checks permissions on the protected pages, and every record belongs to its owner.' },
      { Icon: PiUsersThreeDuotone, title: 'Family vs student expenses', text: 'Family spending is kept as personal expenses with who paid and for whom (a family member or Family (all)), separate from my normal student expenses. A personal entry can be converted to a normal one.' },
      { Icon: PiChartBarDuotone, title: 'Monthly reports & charts', text: 'Dashboard by day, week, month or custom range: category breakdown with % share, payment-method split, base vs voluntary spending and monthly income. Analytics over several months with click-to-drill-down charts, plus CSV / JSON export.' },
      { Icon: PiScalesDuotone, title: 'Income \u2194 expense tally', text: 'Each income is matched against the expenses it paid for, with bulk and partial matches, so I can see where every rupee went.' },
      { Icon: PiHandshakeDuotone, title: 'Friends, credits & debts', text: 'Bill splitting with friends, partial payments and settlements with live per-friend balances. Credits and debts link to the expenses and income they turn into.' },
      { Icon: PiReceiptDuotone, title: 'Cash register, audits & statements', text: 'Daily cash register with carry-forward and reconciliation, a Google Pay statement auditor that flags unrecorded transactions, and printable statements with page and month totals.' },
      { Icon: PiNotePencilDuotone, title: 'Everyday tools', text: 'Notes with pins and tags, savings with withdrawals, receipt photos in a gallery, vehicle petrol and odometer logs, and a trip planner with maps.' },
      { Icon: PiCodeDuotone, title: 'Built to be reliable', text: 'Laravel 13 on PHP 8.4 with a service layer, database transactions for multi-row writes and 28 feature-test files. Runs in Docker on Render with PostgreSQL on Supabase.' },
    ],
    tech: ['Laravel', 'PHP', 'PostgreSQL', 'Supabase', 'Chart.js', 'Tailwind CSS', 'Docker', 'Render', 'Cloudinary'],
    github: 'https://github.com/Aanirudh02/Persnol-Tracking-',
  },
  {
    id: 'financial-eye',
    title: 'Financial Eye',
    tagline: 'AI-Powered Financial Intelligence & Anomaly Detection',
    Icon: PiChartLineUpDuotone,
    category: 'AI/ML',
    badges: [{ label: 'Machine learning + AI', Icon: PiStarDuotone }],
    summary:
      'Imports sales, purchase, payment and bank data, shows the financial position on a dashboard, flags suspicious transactions with rules and an Isolation Forest model, and answers questions about those flags using the actual records.',
    highlights: [
      <><strong>Imports</strong> CSV and Excel files with row-level validation, and manages sales invoices, purchase invoices and payments.</>,
      <><strong>Dashboard</strong> of sales, purchases, receivables, payables and monthly trends.</>,
      <><strong>Flags</strong> duplicates, unusual amounts, unusual frequency, discounts and price changes, using rules plus an Isolation Forest model.</>,
      <><strong>Scores</strong> each flag from 0 to 100 (High / Medium / Low) with stored evidence. A reviewer sets a status and adds investigation notes.</>,
      <><strong>Answers questions</strong> with transaction references using an LLM, and exports filtered results to CSV.</>,
      <>A flag means &ldquo;worth reviewing&rdquo;. The system does not decide that something is fraud.</>,
    ],
    tech: ['Vue 3', 'TypeScript', 'FastAPI', 'PostgreSQL', 'scikit-learn', 'Pandas', 'Chart.js', 'Docker'],
    github: 'https://github.com/Aanirudh02/-Financial-Eye',
  },
  {
    id: 'pethub',
    title: 'PetHub',
    tagline: 'Pet Care Management System',
    Icon: PiPawPrintDuotone,
    category: 'Full Stack',
    summary: 'A pet-care platform with modules for veterinary consultation, trainer booking and grooming services, backed by REST APIs and PostgreSQL.',
    highlights: [
      <>Modules for <strong>veterinary consultation</strong>, <strong>trainer booking</strong> and <strong>grooming services</strong>, backed by REST APIs and PostgreSQL.</>,
      <><strong>Redis-backed real-time chat</strong> between pet owners and service providers.</>,
      <><strong>Cloudinary</strong> media uploads.</>,
    ],
    tech: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Cloudinary'],
    github: 'https://github.com/Aanirudh02/PetHub',
  },
  {
    id: 'supermarket',
    title: 'Supermarket Billing & Inventory',
    tagline: 'Desktop billing and inventory app',
    Icon: PiStorefrontDuotone,
    category: 'System',
    summary: 'A JavaFX desktop billing app with role-based login, automatic invoice generation and stock updated on every sale.',
    highlights: [
      <><strong>Role-based login</strong> for billing staff and admins.</>,
      <><strong>Automatic invoice generation</strong>, with stock updated on every sale.</>,
      <>Products and transaction history stored in <strong>MySQL through JDBC</strong>, managing 200+ products.</>,
    ],
    tech: ['Java', 'JavaFX', 'MySQL', 'JDBC'],
    github: 'https://github.com/Aanirudh02/Super-Market-Billing-System',
  },
  {
    id: 'ecommerce',
    title: 'Multi-Role E-Commerce Platform',
    tagline: 'Role-based product and delivery management',
    Icon: PiShoppingBagDuotone,
    category: 'Full Stack',
    summary: 'An e-commerce platform with separate seller, customer and delivery roles, JWT authentication and real-time order tracking.',
    highlights: [
      <>Designed the system with <strong>seller, customer and delivery</strong> roles.</>,
      <>Implemented <strong>JWT authentication</strong> and <strong>real-time order tracking</strong>.</>,
      <>Managed 100+ product listings and order workflows.</>,
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/DIVAKAR-0110/Ecommerce-website--Edu-tantr',
  },
  {
    id: 'animal-health',
    title: 'Smart Animal Health',
    tagline: 'AI-powered pet disease prediction',
    Icon: PiBrainDuotone,
    category: 'AI/ML',
    summary: 'Predicts pet diseases from images and symptoms, and recommends medicines.',
    highlights: [
      <>Built a <strong>CNN image classifier</strong> for disease detection.</>,
      <>Developed a <strong>symptom-based ML model</strong> for prediction.</>,
      <>Integrated a <strong>medicine recommendation</strong> system.</>,
    ],
    tech: ['Python', 'Flask', 'TensorFlow', 'scikit-learn'],
    github: 'https://github.com/Dharaneesh017/Pet-Disease-Predictor',
  },
  {
    id: 'counseling',
    title: 'Online Counseling Platform',
    tagline: 'Anonymous mental-health support',
    Icon: PiHandHeartDuotone,
    category: 'Full Stack',
    summary: 'A support platform where users can post anonymously and get help from listeners and consultants.',
    highlights: [
      <>Multi-role system: <strong>user, listener and consultant</strong>.</>,
      <><strong>Anonymous posting</strong> and real-time interaction.</>,
      <>Community-driven problem solving.</>,
    ],
    tech: ['React', 'Django'],
    github: 'https://github.com/Aanirudh02/Consultation',
  },
  {
    id: 'payment-sim',
    title: 'Payment Simulation System',
    tagline: 'Simulated real-world payment workflows',
    Icon: PiCreditCardDuotone,
    category: 'Web',
    summary: 'Simulates UPI, card and net-banking payments with validation and transaction logic.',
    highlights: [
      <>Implemented <strong>UPI, card and net-banking</strong> flows.</>,
      <>Built secure <strong>validation and transaction logic</strong>.</>,
      <>Designed a smooth payment experience for users.</>,
    ],
    tech: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/DhanujaKumar/Simulation-of-Online-Payment-System',
  },
]

const FILTERS = ['All', 'Full Stack', 'AI/ML', 'Web', 'System']

const highlightsOf = (p) => p.highlights ?? p.features.map((f) => <><strong>{f.title}:</strong> {f.text}</>)

function FeaturedCard({ p, onOpen }) {
  return (
    <article className="card project-card featured">
      <div className="featured-head">
        <div className="top">
          <span className="icon-tile"><p.Icon size={28} /></span>
          <div>
            <p className="featured-label">Featured project</p>
            <h3>{p.title}</h3>
            <p className="tagline">{p.tagline}</p>
          </div>
        </div>
        <Badges items={p.badges} />
      </div>
      <p className="summary">{p.summary}</p>
      <div className="feature-grid">
        {p.features.map(({ Icon, title, text }) => (
          <div className="feature" key={title}>
            <span className="feature-icon"><Icon size={20} /></span>
            <div><h4>{title}</h4><p>{text}</p></div>
          </div>
        ))}
      </div>
      <div className="tech-pills">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="card-actions">
        <a className="btn btn-ghost btn-sm" href={p.github} target="_blank" rel="noreferrer"><FaGithub size={16} /> Code</a>
        <button className="btn btn-primary btn-sm" type="button" onClick={() => onOpen(p)}>Details <PiArrowUpRightBold size={15} /></button>
      </div>
    </article>
  )
}

function Badges({ items }) {
  if (!items?.length) return null
  return (
    <div className="badges">
      {items.map(({ label, Icon, live }) => (
        <span key={label} className={`chip${live ? ' badge-live' : ''}`}><Icon size={15} /> {label}</span>
      ))}
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const featured = list.filter((p) => p.featured)
  const rest = list.filter((p) => !p.featured)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead num="03" kicker="Projects" title="Selected" script="work" lead="Most recent first. ExpenseHub is the one I use every day. Open Details on any card for the full breakdown." />

        <div className="filter-row" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} className={`filter-btn${filter === f ? ' on' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        {featured.map((p) => (
          <Reveal key={p.id} style={{ marginBottom: '1.1rem' }}><FeaturedCard p={p} onOpen={setOpen} /></Reveal>
        ))}

        <div className="project-grid">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 70}>
              <article className="card project-card">
                <div className="top">
                  <span className="icon-tile"><p.Icon size={26} /></span>
                  <div>
                    <h3>{p.title}</h3>
                    <p className="tagline">{p.tagline}</p>
                  </div>
                </div>
                <Badges items={p.badges} />
                <p className="summary">{p.summary}</p>
                <ul>
                  {highlightsOf(p).slice(0, 3).map((h, k) => <li key={k}>{h}</li>)}
                </ul>
                <div className="tech-pills">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="card-actions">
                  <a className="btn btn-ghost btn-sm" href={p.github} target="_blank" rel="noreferrer">
                    <FaGithub size={16} /> Code
                  </a>
                  <button className="btn btn-primary btn-sm" type="button" onClick={() => setOpen(p)}>
                    Details <PiArrowUpRightBold size={15} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(null)} role="presentation">
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={open.title}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
                <span className="icon-tile"><open.Icon size={26} /></span>
                <h3>{open.title}</h3>
              </div>
              <button className="icon-btn" type="button" onClick={() => setOpen(null)} aria-label="Close" autoFocus><PiXBold size={18} /></button>
            </div>
            <p className="tagline">{open.tagline}</p>
            <Badges items={open.badges} />
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, margin: '1rem 0' }}>{open.summary}</p>
            <ul>{highlightsOf(open).map((h, k) => <li key={k}>{h}</li>)}</ul>
            <div className="tech-pills" style={{ marginBottom: '1.25rem' }}>{open.tech.map((t) => <span key={t}>{t}</span>)}</div>
            <a className="btn btn-primary" href={open.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} /> View repository <PiArrowUpRightBold size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
