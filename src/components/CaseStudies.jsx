import { caseStudies } from '../content.js'
import { Section, Tag, List, ReadMore, Block } from './ui.jsx'

export default function CaseStudies() {
  return (
    <Section id="case-studies" title="Case studies" intro={caseStudies.intro} tint>
      <div className="grid-2">
        {caseStudies.items.map((c) => (
          <article key={c.title} className="card card-feature">
            <Tag>{c.tag}</Tag>
            <h3 className="card-title mt">{c.title}</h3>
            <p className="card-sub accent">{c.subtitle}</p>

            <Block label="What it's about">{c.about}</Block>
            <Block label="Methodology"><List items={c.methodology} /></Block>

            <ReadMore label="The story behind it">
              <Block label="What inspired this case study">{c.inspired}</Block>
              <Block label="What it emphasizes">{c.emphasizes}</Block>
              <Block label="The impression it creates">{c.impression}</Block>
            </ReadMore>

            <a className="btn btn-primary card-cta" href={c.link} target="_blank" rel="noreferrer">
              Read case study <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
