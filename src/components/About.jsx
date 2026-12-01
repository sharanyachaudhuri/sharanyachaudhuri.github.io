import { profile } from '../content.js'

export default function About() {
  return (
    <section id="about" className="hero" aria-labelledby="about-title">
      <div className="hero-blob" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="tag tag-mint">{profile.degreeLine[1]} · {profile.degreeLine[2]}</span>
          <p className="hero-eyebrow">Hi, I'm</p>
          <h1 id="about-title" className="hero-title">{profile.firstName}</h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a href="#experience" className="btn btn-primary">View my work</a>
            <a href="#contact" className="btn btn-secondary">Get in touch</a>
          </div>
        </div>

        <figure className="hero-photo">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </figure>

        <div className="about-card">
          <h2 className="about-title">About me</h2>
          <p>{profile.bio}</p>
          <p className="degree-line">
            {profile.degreeLine.map((part, i) => (
              <span key={part}>
                {i > 0 && <span className="dot" aria-hidden="true">·</span>}
                {part}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
