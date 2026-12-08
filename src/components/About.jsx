import {
  PiDatabaseDuotone,
  PiLightbulbDuotone,
  PiLightningDuotone,
  PiTrophyDuotone,
  PiUsersThreeDuotone,
  PiPaintBrushDuotone,
} from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'

const FOCUS = [
  { Icon: PiDatabaseDuotone, title: 'Reliable systems', text: 'Data models, permissions and business rules that stay correct as products grow: multi-tenant ERPs, SaaS platforms, finance apps.' },
  { Icon: PiLightbulbDuotone, title: 'Product thinking', text: 'Building the features people actually need. ExpenseHub started as a tool for my own family’s money.' },
  { Icon: PiLightningDuotone, title: 'Performance', text: 'Finding the slow path and fixing it, like cutting a price review from about 28,000 SQL queries (7 s) to about 500 (under 1 s).' },
  { Icon: PiTrophyDuotone, title: 'Hackathons', text: 'From idea to working prototype in a weekend is where my instincts get sharper.' },
  { Icon: PiUsersThreeDuotone, title: 'Leadership', text: 'Treasurer of the FIT INDIA Club at CIT. Good software, like good events, is built by teams who care.' },
  { Icon: PiPaintBrushDuotone, title: 'Clean UI', text: 'Clear dashboards and forms on React, Vue.js and Flutter, so even complex features are easy to use.' },
]

const STATS = [
  ['8.02 / 10', 'CGPA at CIT'],
  ['6 months', 'Software developer internship'],
  ['8 projects', 'Built end to end'],
  ['8 cleared', 'Hindi language exams'],
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead num="01" kicker="About" title="A little about" script="me" />

        <div className="about-grid">
          <Reveal>
            <div className="card code-card" aria-hidden="true">
              <div className="c">{'// about.js'}</div>
              <div><span className="k">const</span> dev = {'{'}</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">name: <span className="s">&quot;Aanirudh P&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">role: <span className="s">&quot;Full-Stack Developer&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">stack: [<span className="s">&quot;Laravel&quot;</span>, <span className="s">&quot;Frappe&quot;</span>, <span className="s">&quot;React&quot;</span>, <span className="s">&quot;SQL&quot;</span>],</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">college: <span className="s">&quot;CIT, Coimbatore&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">status: <span className="s">&quot;Open to work&quot;</span>,</div>
              <div>{'}'}</div>
            </div>
            <div className="bio">
              <p>I&apos;m an <strong>M.Sc. Software Systems (5-year integrated)</strong> student at Coimbatore Institute of Technology and a <strong>full-stack developer</strong>, enthusiastic about software and looking for job opportunities.</p>
              <p>At <strong>IMIK Technologies</strong> I spent six months building real products: core modules of <strong>Techslon Books</strong>, a multi-tenant Frappe/ERPNext ERP for FMCG distributors, and features for <strong>CoiioT</strong>, a Laravel IoT production-monitoring SaaS with a Flutter app.</p>
              <p>I work mostly in <strong>PHP/Laravel, Python (Frappe, Django), React, Vue.js and SQL</strong>. I enjoy the parts users never see: permissions, pricing rules, data migrations and query performance.</p>
              <p>I&apos;ve cleared all 8 Hindi language examinations. Beyond code, I&apos;m Treasurer of the FIT INDIA Club. I believe great software is built by people who care as much about teamwork as technology.</p>
            </div>
            <div className="stat-grid">
              {STATS.map(([v, l]) => (
                <div className="card stat-card" key={l}><b>{v}</b><small>{l}</small></div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="about-side">
            <h3 className="focus-title">What drives me</h3>
            <div className="focus-list">
              {FOCUS.map(({ Icon, title, text }) => (
                <div className="card focus-item" key={title}>
                  <span className="icon-tile"><Icon size={24} /></span>
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
