import AnimatedSection from './AnimatedSection'
import { testimonials } from '../data/services'

const featuredTestimonials = [
  { ...testimonials[0], project: 'Technika 2k25', role: 'General Secretary, Technika' },
  { ...testimonials[1], project: 'IMPACT 2025', name: 'Prof. Dr. Gyanendra Tiwari' },
]

const projectPartners = [
  { project: 'Elyssia 3.0', name: 'AIIMS Kalyani team', role: 'Festival organizers' },
  { project: 'IEEE BITP', name: 'Dr. Mayank Singh', role: 'Student Branch Counsellor' },
  { project: 'IVDC 2027', name: 'Dr. Monika Singh and Dr. Ashish Dubey' },
]

export default function ProjectPartners() {
  return (
    <section className="partner-section" aria-labelledby="partners-heading">
      <div className="wrap section">
        <AnimatedSection className="partner-heading">
          <h2 id="partners-heading">The people behind the projects</h2>
          <p className="lede">From campus festivals to academic conferences, meet the teams who brought these projects to us.</p>
        </AnimatedSection>
        <div className="testimonial-grid">
          {featuredTestimonials.map(({ project, name, role, quote }) => (
            <AnimatedSection key={project} className="partner-card">
              <figure>
                <p className="eyebrow">{project}</p>
                <blockquote>{quote}</blockquote>
                <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
        <ul className="partner-list" aria-label="More project partners">
          {projectPartners.map(({ project, name, role }) => (
            <li key={project}>
              <AnimatedSection className="partner-card">
                <p className="eyebrow">{project}</p>
                <h3>{name}</h3>
                {role && <p>{role}</p>}
              </AnimatedSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
