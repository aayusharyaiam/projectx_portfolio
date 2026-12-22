import { useState } from 'react'
import AnimatedSection from '../components/AnimatedSection'

const email = 'eventrrs.org@gmail.com'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [draft, setDraft] = useState('')

  async function sendMessage(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const { name, email: sender, message, website } = Object.fromEntries(new FormData(form))
    // Only bots fill the hidden field. Look successful, and send nothing.
    if (website) return setStatus('sent')
    const subject = 'EVENTRR project inquiry'
    const body = `${message}\n\nFrom ${name} (${sender})`
    setDraft(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: sender, message, _subject: subject, _captcha: 'false' }),
      })
      const result = await response.json()
      if (!response.ok || ![true, 'true'].includes(result.success)) throw new Error('Submission failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="wrap section">
      <AnimatedSection className="page-intro">
        <h1>Start a project<span>.</span></h1>
        <p className="lede">Share what you’re building, who it’s for, and when you’d like to launch.</p>
      </AnimatedSection>
      <div className="contact-grid">
        <AnimatedSection className="panel">
          <form onSubmit={sendMessage}>
            <div className="form-row">
              <label>Your name<input name="name" autoComplete="name" maxLength={120} required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} spellCheck={false} required /></label>
            </div>
            <label>About your project<textarea name="message" rows="6" maxLength={4000} required /></label>
            <div className="form-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <button className="button primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'sent' && <p role="status">Your message was sent.</p>}
            {status === 'error' && (
              <p role="alert">Couldn’t send your message. <a className="text-link" href={draft}>Open an email draft</a> instead.</p>
            )}
          </form>
        </AnimatedSection>
        <AnimatedSection className="panel contact-details">
          <h2>Contact details</h2>
          <p><a href={`mailto:${email}`}>{email}</a></p>
          <p><a href="tel:+919256280731">+91 92562 80731</a></p>
          <p>Based in India · Working remotely</p>
        </AnimatedSection>
      </div>
    </section>
  )
}
