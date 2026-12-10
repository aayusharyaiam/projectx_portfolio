import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import { services, processSteps } from '../data/services'

export default function About() {
  return (
    <div className="wrap section">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">About EVENTRR</p>
        <h1>Design and engineering, <em>under one roof.</em></h1>
        <p className="lede">We design and develop websites for festivals, conferences, and institutions. We’re also building Eventrr Ticketing, a platform for college event bookings, payments, QR tickets, and gate check-in.</p>
        <a className="text-link" href="/#eventrr-ticketing">Explore Eventrr Ticketing <span aria-hidden="true">↗</span></a>
      </AnimatedSection>
      <section className="section">
        <h2>What we do</h2>
        <div className="info-grid">
          {services.map(({ title, description }) => (
            <AnimatedSection className="panel" key={title}><h3>{title}</h3><p>{description}</p></AnimatedSection>
          ))}
        </div>
      </section>
      <section className="section">
        <h2>How we work</h2>
        <ol className="process">
          {processSteps.map(({ number, title, description }) => (
            <li key={title}><AnimatedSection><span className="eyebrow">{number}</span><h3>{title}</h3><p>{description}</p></AnimatedSection></li>
          ))}
        </ol>
      </section>
      <Link to="/developers" className="button primary">Meet the team <span aria-hidden="true">↗</span></Link>
    </div>
  )
}
