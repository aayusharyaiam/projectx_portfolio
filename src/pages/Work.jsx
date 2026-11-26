import { useState } from 'react'
import AnimatedSection from '../components/AnimatedSection'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const categories = ['All projects', ...new Set(projects.map((project) => project.category))]

export default function Work() {
  const [category, setCategory] = useState(categories[0])
  const visibleProjects = category === categories[0] ? projects : projects.filter((project) => project.category === category)

  return (
    <section className="wrap section">
      <AnimatedSection className="page-intro">
        <h1>Selected work<span>.</span></h1>
        <p className="lede">Explore the websites and tools we’ve built for festivals, institutions, and teams.</p>
      </AnimatedSection>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
      <p className="result-count" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      <div className="project-grid">{visibleProjects.map((project) => <ProjectCard key={project.id} project={project} showStats />)}</div>
    </section>
  )
}
