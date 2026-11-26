import AnimatedSection from './AnimatedSection'
import LoadingImage from './LoadingImage'

export function ProjectImage({ project, eager = false }) {
  return (
    <LoadingImage
      className="project-image"
      src={project.image}
      alt={`${project.title} website preview`}
      width="1440"
      height="900"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

export default function ProjectCard({ project, showStats = false }) {
  return (
    <AnimatedSection className="project-card">
      <article>
        {project.image && <ProjectImage project={project} />}
        <div className="project-body">
          <p className="eyebrow">{project.category}{project.year && ` / ${project.year}`}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {project.tags?.length > 0 && <ul className="tags" aria-label="Technologies">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>}
          {showStats && project.stats && (
            <details className="project-stats">
              <summary>Project metrics</summary>
              <dl>
                {Object.entries(project.stats).map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </details>
          )}
          <div className="project-links">
            {project.link && <a target="_blank" rel="noopener noreferrer" href={project.link} aria-label={`Visit ${project.title} online`}>Visit site ↗</a>}
            {project.frontendRepo && <a target="_blank" rel="noopener noreferrer" href={project.frontendRepo} aria-label={`Frontend source for ${project.title}`}>Source code ↗</a>}
            {project.backendRepo && <a target="_blank" rel="noopener noreferrer" href={project.backendRepo} aria-label={`Backend source for ${project.title}`}>Backend ↗</a>}
          </div>
        </div>
      </article>
    </AnimatedSection>
  )
}
