import { useState } from 'react'

export function Section({ id, title, intro, children, tint = false }) {
  return (
    <section id={id} className={`section${tint ? ' section-tint' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export function Tag({ children, tone = 'lilac' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}

export function List({ items }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

// Hides longer write-ups until the reader asks for them.
export function ReadMore({ label = 'Read more', children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`readmore${open ? ' is-open' : ''}`}>
      {open && <div className="readmore-body">{children}</div>}
      <button type="button" className="readmore-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Show less' : label}
        <span className="chev" aria-hidden="true">⌄</span>
      </button>
    </div>
  )
}

export function Block({ label, children }) {
  return (
    <div className="block">
      <h4 className="block-label">{label}</h4>
      {typeof children === 'string' ? <p>{children}</p> : children}
    </div>
  )
}
