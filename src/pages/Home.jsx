import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import ProjectCard, { ProjectImage } from '../components/ProjectCard'
import ProjectPartners from '../components/ProjectPartners'
import { projects } from '../data/projects'
import dashboardImg from '../assets/eventrr-dashboard.webp'

const productFeatures = [
  ['College workspaces', 'Create events, set capacity and ticket prices, give staff access by role, and track bookings and sales in one dashboard.'],
  ['Payments and tickets', 'Connect an event registration site to Eventrr to collect payments and issue one QR ticket per paid seat.'],
  ['Gate check-in', 'Give volunteers scanner access to verify paid tickets and catch repeat scans at each checkpoint.'],
]

export default function Home() {
  const featured = projects[0]

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Independent digital studio</p>
            <h1>We build the web for <em>what’s next.</em></h1>
            <p className="lede">EVENTRR builds websites for festivals, institutions, and student communities. We’re also building ticketing tools for college events.</p>
            <div className="actions">
              <Link className="button primary" to="/work">Explore our work <span aria-hidden="true">↗</span></Link>
              <a className="button secondary" href="#eventrr-ticketing">Explore Eventrr Ticketing</a>
            </div>
          </div>
          <AnimatedSection className="hero-preview">
            <figure>
              <div className="preview-bar"><span aria-hidden="true">● ● ●</span><span>{featured.subtitle}</span></div>
              <ProjectImage project={featured} eager />
              <figcaption><span>Featured project</span><Link to="/work">View portfolio <span aria-hidden="true">↗</span></Link></figcaption>
            </figure>
          </AnimatedSection>
        </div>
      </section>
      <section className="wrap section">
        <AnimatedSection className="section-heading">
          <h2>Selected work</h2>
          <Link className="text-link" to="/work">All projects <span aria-hidden="true">↗</span></Link>
        </AnimatedSection>
        <div className="project-grid featured-projects">{projects.slice(0, 4).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </section>
      <section id="eventrr-ticketing" className="wrap section product-section" aria-labelledby="product-heading">
        <AnimatedSection>
          <h2 id="product-heading">Eventrr Ticketing</h2>
          <p className="lede">We’re building a ticketing platform for college festivals and conferences, from registration on your event site to check-in at the gate.</p>
          <div className="product-showcase">
            <figure className="product-shot">
              <img src={dashboardImg} alt="Eventrr sales dashboard with ticket totals and sales by event" width="1440" height="900" loading="lazy" decoding="async" />
              <figcaption>The Eventrr dashboard, shown with sample data.</figcaption>
            </figure>
            <dl className="product-points">
              {productFeatures.map(([title, description]) => (
                <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
          <p className="product-roadmap">We’re exploring hosted registration and WhatsApp ticket delivery so organisers can run more of the event from one workspace.</p>
          <Link className="text-link" to="/contact">Talk to us about Eventrr <span aria-hidden="true">↗</span></Link>
        </AnimatedSection>
      </section>
      <ProjectPartners />
      <section className="wrap section" aria-labelledby="contact-heading">
        <AnimatedSection className="home-contact">
          <div>
            <p className="eyebrow">Contact EVENTRR</p>
            <h2 id="contact-heading">What are you building?</h2>
            <p className="lede">Tell us about your project, the people it’s for, and when you’d like to launch.</p>
          </div>
          <Link className="button primary" to="/contact">
            Contact us <span aria-hidden="true">↗</span>
          </Link>
        </AnimatedSection>
      </section>
    </>
  )
}
