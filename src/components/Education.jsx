import { PiBooksDuotone, PiCalendarDuotone, PiSealCheckDuotone } from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import SectionHead from './SectionHead'
import collegeImg from '../assets/college.png'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead num="05" kicker="Education" title="Where I" script="study" />

        <div className="edu-grid">
          <Reveal>
            <article className="card edu-card" style={{ height: '100%' }}>
              <img src={collegeImg} alt="Coimbatore Institute of Technology" />
              <div>
                <h3>Coimbatore Institute of Technology</h3>
                <p className="deg">M.Sc. Software Systems (5-Year Integrated)</p>
                <div className="meta">
                  <span className="chip"><PiCalendarDuotone size={15} /> 2023 – 2028 (Expected)</span>
                  <span className="chip"><PiSealCheckDuotone size={15} /> CGPA 8.02 / 10</span>
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="card edu-card" style={{ height: '100%' }}>
              <span className="icon-tile" style={{ width: 56, height: 56 }}><PiBooksDuotone size={28} /></span>
              <div>
                <h3>National Model Matriculation Higher Secondary School</h3>
                <p className="deg">Grade 12</p>
                <div className="meta">
                  <span className="chip"><PiCalendarDuotone size={15} /> 2022 – 2023</span>
                  <span className="chip"><PiSealCheckDuotone size={15} /> 86.7%</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
