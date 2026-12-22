import { Link } from 'react-router-dom'
import { developers } from '../data/developers'
import { Wordmark } from './Navbar'
import { legalPages } from '../legal/pages'

const footerLinks = [
  ['/work', 'Selected work'],
  ['/about', 'About the studio'],
  ['/developers', 'Meet the team'],
  ['/contact', 'Contact'],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand">
            <Wordmark />
            <p>Design and development for festivals, institutions, and student communities.</p>
          </div>
          <nav aria-label="Footer navigation">
            {footerLinks.map(([path, label]) => (
              <Link key={path} to={path}>{label}</Link>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>Have a project in mind?</h2>
            <p><a href="mailto:eventrrs.org@gmail.com">eventrrs.org@gmail.com</a></p>
            <ul className="footer-emails">
              {developers.map(({ id, name, socials }) => (
                <li key={id}><span>{name}</span><a href={socials.email}>{socials.email.replace(/^mailto:/, '')}</a></li>
              ))}
            </ul>
            <p>Based in India · Working remotely</p>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} EVENTRR</small>
          <nav className="footer-legal" aria-label="Legal">
            {legalPages.map(({ path, title }) => <Link key={path} to={path}>{title}</Link>)}
          </nav>
        </div>
      </div>
      <Link className="footer-wordmark" to="/" aria-label="EVENTRR home"><span aria-hidden="true">eventrr</span></Link>
    </footer>
  )
}
