import { experience } from '../content.js'
import { Section, List, ReadMore, Block } from './ui.jsx'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience" intro={experience.intro}>
      <ol className="timeline">
        {experience.jobs.map((job) => (
          <li key={job.company} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <article className="card">
              <div className="card-head">
                <div>
                  <h3 className="card-title">{job.company}</h3>
                  <p className="card-sub role">{job.role}</p>
                </div>
                <span className="date">{job.dates}</span>
              </div>

              <div className="metrics">
                {job.metrics.map((m) => (
                  <div key={m.label} className="metric">
                    <span className="metric-value">{m.value}</span>
                    <span className="metric-label">{m.label}</span>
                  </div>
                ))}
              </div>

              <Block label="My responsibility">{job.responsibility}</Block>
              <Block label="What I shipped"><List items={job.shipped} /></Block>

              <ReadMore label="How I worked">
                {job.team && <Block label="Team size"><List items={job.team} /></Block>}
                <Block label="My working style">{job.workingStyle}</Block>
                {job.learned && <Block label="What I learned">{job.learned}</Block>}
              </ReadMore>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
