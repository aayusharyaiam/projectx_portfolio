import { Link } from 'react-router-dom'
import AnimatedSection from '../components/AnimatedSection'
import ProjectCard, { ProjectImage } from '../components/ProjectCard'
import ProjectPartners from '../components/ProjectPartners'
import { projects } from '../data/projects'

export default function Home() {
  const featured = projects[0]

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Independent digital studio</p>
            <h1>We build the web for <em>what’s next.</em></h1>
            <p className="lede">EVENTRR designs and develops websites for festivals, institutions, and student communities.</p>
            <div className="actions">
              <Link className="button primary" to="/work">Explore our work <span aria-hidden="true">↗</span></Link>
              <Link className="button secondary" to="/contact">Start a project</Link>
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
