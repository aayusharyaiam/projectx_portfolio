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
      <span className="brand-mark" aria-hidden="true" />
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
