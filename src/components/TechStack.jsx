import { ChartColumn } from 'lucide-react'
import {
  SiCss,
  SiDjango,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import { Reveal } from '../hooks/useReveal'
import { useTheme } from '../hooks/useTheme'

const GROUPS = [
  {
    title: 'Foundations',
    items: [
      { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', Icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'Java', Icon: SiOpenjdk, color: '#437291' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
      { name: 'Django', Icon: SiDjango, color: '#092E20' },
      { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'Frontend & Tools',
    items: [
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'GitHub', Icon: SiGithub, color: '#181717' },
      { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Power BI', Icon: ChartColumn, color: '#F2C811' },
    ],
  },
]

export default function TechStack() {
  const { theme } = useTheme()
  const dark = theme === 'dark'

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <p className="section-kicker">02 — Skills</p>
          <h2 className="section-title">Tools I build with</h2>
          <p className="section-lead">Official brand marks, grouped the way I actually work — foundations first, then data, then the product layer.</p>
        </Reveal>

        {GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 80}>
            <div className="skill-row" style={{ marginTop: i === 0 ? '2rem' : undefined }}>
              <h3>{group.title}</h3>
              <div className="skill-grid">
                {group.items.map(({ name, Icon, color }) => {
                  const fill = dark && (color === '#181717' || color === '#092E20') ? '#e8f6f2' : color
                  return (
                    <div className="skill-card" key={name} style={{ '--chip': color }}>
                      <Icon size={30} color={fill} title={name} strokeWidth={Icon === ChartColumn ? 2.2 : undefined} />
                      <span>{name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
