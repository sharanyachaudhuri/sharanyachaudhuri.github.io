import { education } from '../content.js'
import { Section, Tag, List, ReadMore, Block } from './ui.jsx'

export default function Education() {
  return (
    <Section id="education" title="Education" intro={education.intro} tint>
      <div className="stack">
        {education.schools.map((s) => (
          <article key={s.school} className="card">
            <div className="card-head">
              <div>
                <h3 className="card-title">{s.school}</h3>
                <p className="card-sub">{s.degree}</p>
              </div>
              <span className="date">{s.dates}</span>
            </div>

            <h4 className="block-label">Coursework</h4>
            <div className="semesters">
              {s.coursework.map((sem) => (
                <details key={sem.term} className="semester">
                  <summary>
                    {sem.term}
                    <span className="count">{sem.courses.length} {sem.courses.length === 1 ? 'item' : 'courses'}</span>
                  </summary>
                  <ul className="pill-list">
                    {sem.courses.map((c) => (
                      <li key={c} className="pill">{c}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>

            <blockquote className="reflection">{s.reflection}</blockquote>
          </article>
        ))}
      </div>

      <h3 className="sub-title">Clubs</h3>
      <div className="grid-2">
        {education.clubs.map((c) => (
          <article key={c.name} className="card">
            <div className="card-head">
              <div>
                <h4 className="card-title sm">{c.name}</h4>
                <p className="card-sub">{c.org}</p>
              </div>
              <span className="date">{c.dates}</span>
            </div>
            <Tag>{c.role}</Tag>
            <p className="mt">{c.summary}</p>
            <List items={c.points} />
          </article>
        ))}
      </div>

      <h3 className="sub-title">Hackathons</h3>
      <div className="grid-2">
        {education.hackathons.map((h) => (
          <article key={h.name} className="card">
            <div className="card-head">
              <div>
                <h4 className="card-title sm">{h.name}</h4>
                {h.team && <p className="card-sub">{h.team}</p>}
              </div>
              <span className="date">{h.dates}</span>
            </div>
            <Tag tone="mint">{h.badge}</Tag>
            <Block label="Problem statement">{h.problem}</Block>
            <ReadMore label="See our solution">
              <Block label="Our solution"><List items={h.solution} /></Block>
              <Block label="Outcome">{h.outcome}</Block>
            </ReadMore>
          </article>
        ))}
      </div>
    </Section>
  )
}
