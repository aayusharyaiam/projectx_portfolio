import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/developers', 'Team'],
]

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="EVENTRR home">
      <svg className="brand-mark" viewBox="8 14 48 36" aria-hidden="true">
        <path d="M8 14h32v36H8V38a6 6 0 0 0 0-12zM44 14h12v12a6 6 0 0 0 0 12v12H44z" />
      </svg>
      EVENTRR
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Wordmark />
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '≡'}</span>
        </button>
        <nav id="site-nav" aria-label="Main navigation" className={open ? 'navigation open' : 'navigation'}
          onClick={(event) => { if (event.target.closest('a')) setOpen(false) }}>
          {links.map(([path, label]) => <NavLink key={path} to={path} end>{label}</NavLink>)}
          <NavLink className="nav-contact" to="/contact">Get in touch <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  )
}
