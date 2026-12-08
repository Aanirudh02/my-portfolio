import {
  SiChartdotjs, SiCss, SiDjango, SiDocker, SiErpnext, SiFlutter, SiFrappe, SiGit, SiGithub, SiHtml5,
  SiJavascript, SiKeycloak, SiLaravel, SiMariadb, SiMongodb, SiMysql, SiNodedotjs, SiOpenjdk, SiPhp,
  SiPostgresql, SiPostman, SiPython, SiReact, SiRedis, SiTailwindcss, SiVuedotjs,
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'
import {
  PiCodeDuotone, PiStackDuotone, PiDevicesDuotone, PiDatabaseDuotone, PiWrenchDuotone,
  PiPlugsConnectedDuotone, PiFileSqlDuotone, PiChartBarDuotone,
} from 'react-icons/pi'
import { Reveal } from '../hooks/useReveal'
import { useTheme } from '../hooks/useTheme'
import SectionHead from './SectionHead'

// Brand colours that are too dark (or too light) to read on one of the themes get swapped in that theme.
const DARK_ON_DARK = new Set(['#181717', '#092E20', '#000000', '#02569B', '#003545', '#4D4D4D'])

const GROUPS = [
  {
    title: 'Languages', Icon: PiCodeDuotone,
    items: [
      { name: 'PHP', Icon: SiPhp, color: '#777BB4' },
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#E0B400' },
      { name: 'SQL', Icon: PiFileSqlDuotone, color: 'var(--accent)' },
      { name: 'Java', Icon: SiOpenjdk, color: '#437291' },
    ],
  },
  {
    title: 'Frameworks & APIs', Icon: PiStackDuotone,
    items: [
      { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
      { name: 'Frappe Framework', Icon: SiFrappe, color: '#0089FF' },
      { name: 'ERPNext', Icon: SiErpnext, color: '#0089FF' },
      { name: 'Django', Icon: SiDjango, color: '#092E20' },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
      { name: 'REST APIs', Icon: PiPlugsConnectedDuotone, color: 'var(--accent)' },
    ],
  },
  {
    title: 'Frontend & mobile', Icon: PiDevicesDuotone,
    items: [
      { name: 'React', Icon: SiReact, color: '#149ECA' },
      { name: 'Vue.js', Icon: SiVuedotjs, color: '#4FC08D' },
      { name: 'Flutter', Icon: SiFlutter, color: '#02569B' },
      { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', Icon: SiCss, color: '#1572B6' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Chart.js', Icon: SiChartdotjs, color: '#FF6384' },
    ],
  },
  {
    title: 'Databases & caching', Icon: PiDatabaseDuotone,
    items: [
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
      { name: 'MariaDB', Icon: SiMariadb, color: '#003545' },
      { name: 'Redis', Icon: SiRedis, color: '#DC382D' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'Tools & technologies', Icon: PiWrenchDuotone,
    items: [
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'GitHub', Icon: SiGithub, color: '#181717' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'AWS (EC2, S3)', Icon: FaAws, color: '#FF9900' },
      { name: 'Keycloak', Icon: SiKeycloak, color: '#4D4D4D' },
      { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Power BI', Icon: PiChartBarDuotone, color: '#E0A800' },
    ],
  },
]

export default function TechStack() {
  const { theme } = useTheme()
  const dark = theme === 'dark'

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead
          num="02"
          kicker="Skills"
          title="Tools I"
          script="build with"
          lead="Grouped the way I use them: languages first, then frameworks, frontend and mobile, databases, and the tools that ship it."
        />

        <div className="skill-groups">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 60} className="card skill-group">
              <h3><group.Icon size={22} /> {group.title}</h3>
              <div className="skill-grid">
                {group.items.map(({ name, Icon, color }) => (
                  <span className="skill-chip" key={name}>
                    <Icon size={20} color={dark && DARK_ON_DARK.has(color) ? 'var(--text)' : color} aria-hidden="true" />
                    {name}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
