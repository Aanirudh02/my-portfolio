import { Reveal } from '../hooks/useReveal'

/**
 * Section heading: numbered kicker, title with one curly (script) word, optional lead text.
 * `title` is the plain part, `script` the curly word that follows it.
 */
export default function SectionHead({ num, kicker, title, script, lead }) {
  return (
    <Reveal className="section-head">
      <p className="section-kicker">{num} · {kicker}</p>
      <h2 className="section-title">
        {title} {script && <span className="script">{script}</span>}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  )
}
