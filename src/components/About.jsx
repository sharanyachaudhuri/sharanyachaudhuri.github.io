import { profile } from '../content.js'
import { Window } from './ui.jsx'
import { Skyline, SleepyCats } from './Pixel.jsx'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="hero">
        <div className="stars" aria-hidden="true" />
        <Skyline className="skyline" />
        <div className="container hero-inner">
          <Window title="hello_world.txt" className="hero-window">
            <span className="tag tag-mint">{profile.degreeLine[1]} · {profile.degreeLine[2]}</span>
            <p className="hero-eyebrow">&gt; Hi, I'm</p>
            <h1 id="about-title" className="hero-title">
              {profile.firstName}<span className="caret" aria-hidden="true" />
            </h1>
            <p className="hero-tagline">{profile.tagline}</p>
            <div className="hero-actions">
              <a href="#experience" className="btn btn-primary">View my work</a>
              <a href="#contact" className="btn btn-secondary">Get in touch</a>
            </div>
          </Window>

          <Window title="sharanya.jpg" className="hero-photo">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </Window>
        </div>
      </div>

      <div className="container about-wrap">
        <article className="card about-card">
          <SleepyCats />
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
        </article>
      </div>
    </section>
  )
}
