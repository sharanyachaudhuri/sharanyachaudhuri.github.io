import { useState } from 'react'
import { contact } from '../content.js'
import { Section } from './ui.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact" title="Contact" intro={contact.intro}>
      <div className="grid-3">
        {contact.channels.map((c) => (
          <article key={c.kind} className="card contact-card">
            <span className="contact-kind">{c.kind}</span>
            <div className="contact-handle">
              <span>{c.handle}</span>
              {c.copy && (
                <button type="button" className="copy-btn" onClick={() => copy(c.handle)}>
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
            <p className="muted">{c.note}</p>
            <a
              className="text-link"
              href={c.href}
              {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {c.cta} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
