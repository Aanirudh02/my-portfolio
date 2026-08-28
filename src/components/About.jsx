import { Award, Cloud, Lightbulb, Sparkles, Swords, Users } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'

const FOCUS = [
  { icon: Sparkles, title: 'AI Impact', text: 'Engineering AI systems that move from research to real-world deployment.' },
  { icon: Lightbulb, title: 'Product Thinking', text: 'Building features people need — not just what is technically impressive.' },
  { icon: Cloud, title: 'Cloud Scale', text: 'AWS-backed systems designed to stay reliable as usage grows.' },
  { icon: Swords, title: 'Hackathons', text: 'Forty-eight hours from idea to shipped product is where instincts sharpen.' },
  { icon: Users, title: 'Leadership', text: 'Great software is built by teams. I lead with clarity and a bias for action.' },
  { icon: Award, title: 'UX Craft', text: 'Interfaces with purposeful motion and layout — every decision is deliberate.' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">01 — About</p>
          <h2 className="section-title">Who I am</h2>
        </Reveal>

        <div className="about-grid" style={{ marginTop: '1.75rem' }}>
          <Reveal>
            <div className="card code-card" style={{ marginBottom: '1.1rem' }}>
              <div className="c">// about.js</div>
              <div><span className="k">const</span> <span className="s">dev</span> = {'{'}</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">name: <span className="s">&quot;Aanirudh&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">role: <span className="s">&quot;Full-Stack + AI Dev&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">college: <span className="s">&quot;CIT&quot;</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">cgpa: <span className="s">8.05</span>,</div>
              <div style={{ paddingLeft: '1.1rem' }} className="c">status: <span className="s">&quot;Open to work&quot;</span>,</div>
              <div>{'}'}</div>
            </div>
            <div className="bio">
              <p>I&apos;m a MSc Software Systems student at Coimbatore Institute of Technology with a deep passion for building AI-powered web applications that are both functional and visually compelling.</p>
              <p>My journey spans full-stack development using React, machine learning, and cloud technologies — from crafting pixel-perfect UI/UX experiences to deploying intelligent backend systems on AWS.</p>
              <p>I&apos;ve cleared all 8 Hindi language examinations, reflecting my commitment to communication and cultural depth beyond technical skills.</p>
              <p>I thrive in hackathons and collaborative environments. Beyond code, I&apos;m Treasurer of the Fit India Club — believing great software is built by people who care as much about teamwork as technology.</p>
            </div>
            <div className="stat-grid" style={{ marginTop: '1rem' }}>
              {[
                ['8.05 / 10', 'CGPA'],
                ['8 Cleared', 'Hindi exams'],
                ['6+ Built', 'UI/UX projects'],
                ['10+ Shipped', 'AI integrations'],
              ].map(([v, l]) => (
                <div className="card stat-card" key={l}><b>{v}</b><small>{l}</small></div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="section-kicker" style={{ marginBottom: '0.85rem' }}>What drives me</p>
            <div className="focus-list">
              {FOCUS.map(({ icon: Icon, title, text }) => (
                <div className="card focus-item" key={title}>
                  <Icon size={22} color="var(--accent)" strokeWidth={2.1} />
                  <div>
                    <h3>{title}</h3>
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
