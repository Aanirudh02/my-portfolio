import { PiBriefcaseDuotone, PiCertificateDuotone, PiTimerDuotone, PiMapPinDuotone } from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'
import certificatePDF from '../assets/pdf/certificate.pdf'

const MERN_POINTS = [
  'Engineered and tested scalable RESTful APIs using Node.js & Express for seamless client-server communication',
  'Developed responsive React interfaces for dynamic user interactions and smooth UX',
  'Integrated MongoDB Atlas for efficient and scalable data management',
  'Performed API testing and debugging using Postman across development cycles',
  'Built a full-stack live application implementing authentication, CRUD operations, and API workflows',
  'Delivered a functional multi-role platform with authentication, real-time workflows, and optimized API handling',
]

function Pills({ items }) {
  return <div className="tech-pills">{items.map((t) => <span key={t}>{t}</span>)}</div>
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead num="04" kicker="Experience" title="Where I've" script="worked" />

        <Reveal>
          <article className="card exp-card">
            <div className="exp-head">
              <div className="who">
                <span className="icon-tile"><PiBriefcaseDuotone size={26} /></span>
                <div>
                  <h3>Software Developer Intern</h3>
                  <p className="org">IMIK Technologies</p>
                </div>
              </div>
              <div className="when">
                <div>25 May 2026 – 1 Dec 2026</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><PiMapPinDuotone size={14} /> Coimbatore</div>
              </div>
            </div>

            <div className="exp-project">
              <h4>Techslon Books – ERP for FMCG Distributors</h4>
              <p className="sub">Frappe · ERPNext · Python · Vue 3. My main project: a large, multi-tenant ERP built for real distributor businesses.</p>
              <ul>
                <li>Built <strong>core modules of a multi-tenant ERP</strong> as a custom Frappe app on ERPNext.</li>
                <li>Designed a <strong>Margin/Markup pricing engine</strong> with <strong>GST-inclusive pricing</strong> (India Compliance).</li>
                <li>Built <strong>quotations with stock holds</strong> and a <strong>legacy data migration wizard</strong> to move existing business data in.</li>
                <li>Integrated <strong>Keycloak single sign-on (OAuth 2.0 / OIDC)</strong> across client sites, with per-site access and user sync.</li>
                <li>Rewrote the price-review loading: from about <strong>28,000 SQL statements (7 s)</strong> to about <strong>500 (under 1 s)</strong>.</li>
                <li><strong>Co-built the AWS deployment</strong> (EC2, Docker, S3).</li>
              </ul>
              <div className="perf" aria-label="Price review performance, before and after">
                <h5><PiTimerDuotone size={18} /> Price review: queries and load time</h5>
                <div className="perf-row before"><span>Before</span><div className="track"><i /></div><b>~28,000 queries · 7 s</b></div>
                <div className="perf-row after"><span>After</span><div className="track"><i /></div><b>~500 queries · &lt;1 s</b></div>
              </div>
              <Pills items={['Frappe', 'ERPNext', 'Python', 'Vue 3', 'MariaDB', 'Keycloak', 'AWS EC2', 'S3', 'Docker']} />
            </div>

            <div className="exp-project">
              <h4>CoiioT – IoT Production Monitoring SaaS & Mobile App</h4>
              <p className="sub">Laravel · PHP · React · Flutter</p>
              <ul>
                <li>Built features for a <strong>multi-tenant Laravel platform</strong> that monitors factory machinery, including a <strong>six-role permission matrix</strong>, <strong>production dashboards</strong> and a <strong>React onboarding wizard</strong>.</li>
                <li>Developed features for its <strong>Flutter mobile app</strong>.</li>
              </ul>
              <Pills items={['Laravel', 'PHP', 'React', 'Flutter']} />
            </div>
          </article>
        </Reveal>

        <Reveal delay={80}>
          <article className="card exp-card">
            <div className="exp-head">
              <div className="who">
                <span className="icon-tile"><PiBriefcaseDuotone size={26} /></span>
                <div>
                  <h3>Full-Stack Developer Intern (MERN)</h3>
                  <p className="org">Edu Tantr</p>
                </div>
              </div>
              <div className="when">
                <div>Aug 2025 – Nov 2025</div>
                <div>Remote</div>
              </div>
            </div>
            <div className="exp-project">
              <ul>{MERN_POINTS.map((c) => <li key={c}>{c}</li>)}</ul>
              <Pills items={['React', 'Node.js', 'Express.js', 'MongoDB', 'Postman', 'REST APIs']} />
              <button className="btn btn-ghost btn-sm" type="button" style={{ marginTop: '1rem' }} onClick={() => window.open(certificatePDF, '_blank')}>
                <PiCertificateDuotone size={18} /> Internship certificate
              </button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
