import { Component } from 'react'

// A tab opened before a deploy can ask for a page file that no longer exists.
const staleBuild = /dynamically imported module|module script failed|preload CSS/i

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    const stale = staleBuild.test(error?.message ?? '')
    return (
      <section className="wrap page-intro not-found" role="alert">
        <h1>{stale ? 'This site was updated.' : 'This page stopped working.'}</h1>
        <p className="lede">{stale ? 'Reload to get the latest version.' : 'Reload to try again, or email us if it keeps happening.'}</p>
        <div className="actions">
          <button className="button primary" type="button" onClick={() => window.location.reload()}>Reload page</button>
          <a className="button secondary" href="/">Back to home</a>
        </div>
      </section>
    )
  }
}
