import { projects } from '../content.js'
import { Section, List, ReadMore, Block } from './ui.jsx'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro={projects.intro}>
      <div className="stack">
        {projects.items.map((p) => (
          <article key={p.name} className="card">
            <h3 className="card-title">{p.name}</h3>
            <p className="card-sub accent">{p.subtitle}</p>

            <ul className="pill-list stack-pills" aria-label="Tech used">
              {p.stack.map((t) => (
                <li key={t} className="pill pill-mint">{t}</li>
              ))}
            </ul>

            <div className="grid-2 tight">
              <Block label="Problem statement">{p.problem}</Block>
              <Block label="My solution">{p.solution}</Block>
            </div>

            <ReadMore label="Tech, outcome and impact">
              <Block label="Tech used and how I used it"><List items={p.tech} /></Block>
              <Block label="Final outcome">{p.outcome}</Block>
              <Block label="Potential impact">{p.impact}</Block>
            </ReadMore>
          </article>
        ))}
      </div>
    </Section>
  )
}
