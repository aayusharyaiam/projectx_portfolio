import { BrowserRouter, Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import { legalPages } from './legal/pages'
const Home = lazy(() => import('./pages/Home'))
const Work = lazy(() => import('./pages/Work'))
const About = lazy(() => import('./pages/About'))
const Developers = lazy(() => import('./pages/Developers'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))

const titles = {
  '/': 'Event websites and college ticketing',
  '/work': 'Selected work',
  '/about': 'About the studio',
  '/developers': 'The team',
  '/contact': 'Contact',
  ...Object.fromEntries(legalPages.map(({ path, title }) => [path, title])),
}

function RouteEffects() {
  const { pathname } = useLocation()
  const navigation = useNavigationType()

  useEffect(() => {
    document.title = `EVENTRR • ${titles[pathname.replace(/\/$/, '') || '/'] || 'Page not found'}`
    if (navigation !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [pathname, navigation])

  return null
}

function NotFound() {
  // Every path is served the app, so tell crawlers this one is not a real page.
  useEffect(() => {
    const robots = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  return (
    <section className="wrap page-intro not-found">
      <p className="error-code" aria-hidden="true">404</p>
      <h1>Page not found.</h1>
      <p className="lede">The page may have moved or the address may be incorrect.</p>
      <div className="actions">
        <Link className="button primary" to="/">Back to home <span aria-hidden="true">↗</span></Link>
        <Link className="button secondary" to="/work">Explore our work</Link>
      </div>
    </section>
  )
}

function PageLoading() {
  return (
    <div className="wrap section route-loading" role="status">
      <span className="loading-label"><span className="loading-spinner" aria-hidden="true" /> Loading page</span>
      <div aria-hidden="true" className="route-skeleton">
        <div className="skeleton skeleton-heading" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-panel" />
      </div>
    </div>
  )
}

function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar key={`nav-${pathname}`} />
      <main id="main-content" tabIndex={-1} key={pathname}>
        <ErrorBoundary>
        <Suspense fallback={<PageLoading />}>
          <div className="page-enter">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/about" element={<About />} />
              <Route path="/developers" element={<Developers />} />
              <Route path="/contact" element={<Contact />} />
              {legalPages.map(({ path, file }) => <Route key={path} path={path} element={<Legal file={file} />} />)}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <RouteEffects />
    </>
  )
}

export default function App() {
  return <BrowserRouter><Layout /></BrowserRouter>
}
