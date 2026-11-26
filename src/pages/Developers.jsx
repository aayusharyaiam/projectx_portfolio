import AnimatedSection from '../components/AnimatedSection'
import LoadingImage from '../components/LoadingImage'
import { developers } from '../data/developers'

const socialLabels = { github: 'GitHub', website: 'Website', linkedin: 'LinkedIn', instagram: 'Instagram', email: 'Email' }

export default function Developers() {
  return (
    <section className="wrap section">
      <AnimatedSection className="page-intro">
        <p className="eyebrow">The EVENTRR team</p>
        <h1>Meet the team<span>.</span></h1>
        <p className="lede">Three developers working across interfaces, applications, and the systems behind them.</p>
      </AnimatedSection>
      <div className="team-grid">
        {developers.map(({ id, avatar, name, role, bio, skills, socials }) => (
          <AnimatedSection key={id} className="panel profile">
            <article>
              <LoadingImage className="portrait" src={avatar} alt={name} width="400" height="400" decoding="async" />
              <p className="eyebrow">{role}</p>
              <h2>{name}</h2>
              <p>{bio}</p>
              <ul className="tags" aria-label="Skills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              <div className="project-links">
                {Object.entries(socials).map(([type, url]) => <a target={type === 'email' ? undefined : '_blank'} rel={type === 'email' ? undefined : 'noopener noreferrer'} key={type} href={url} aria-label={`${name} on ${socialLabels[type]}`}>{socialLabels[type]} ↗</a>)}
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
