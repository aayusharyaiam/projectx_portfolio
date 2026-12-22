import AnimatedSection from './AnimatedSection'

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
