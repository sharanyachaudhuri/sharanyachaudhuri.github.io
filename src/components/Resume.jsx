import { profile } from '../content.js'
import { Section } from './ui.jsx'

export default function Resume() {
  return (
    <Section id="resume" title="Resume" intro="A one-page snapshot of everything above." tint>
      <div className="card resume-card">
        <div className="resume-actions">
          <a className="btn btn-primary" href={profile.resume} download>Download PDF</a>
          <a className="btn btn-secondary" href={profile.resume} target="_blank" rel="noreferrer">Open in new tab</a>
        </div>
        <iframe className="resume-frame" src={`${profile.resume}#view=FitH`} title={`${profile.name} resume`} loading="lazy" />
        <p className="muted small">Preview not loading? Use "Open in new tab" or download the PDF above.</p>
      </div>
    </Section>
  )
}
