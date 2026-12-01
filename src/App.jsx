import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import CaseStudies from './components/CaseStudies.jsx'
import Projects from './components/Projects.jsx'
import Resume from './components/Resume.jsx'
import Contact from './components/Contact.jsx'
import { Skyline } from './components/Pixel.jsx'
import { profile } from './content.js'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <About />
        <Education />
        <Experience />
        <CaseStudies />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Skyline className="footer-skyline" />
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#about">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
