import { useState } from 'react'
import SocialLinks from './SocialLinks'
import resume from '../data/resume'

// Submissions are POSTed to Formspree (resume.contact.formEndpoint), which emails them.
// `_gotcha` is a hidden honeypot field: real visitors never fill it, bots usually do.
export default function Contact() {
  const { contact, contactSection, name, copyrightYear } = resume
  const [form, setForm] = useState({ name: '', email: '', message: '', _gotcha: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
      setForm({ name: '', email: '', message: '', _gotcha: '' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-card mesh">
          <div className="contact-copy">
            <span className="eyebrow-pill">Get in touch</span>
            <h2>
              {contactSection.heading} <em>{contactSection.cta}</em>
            </h2>
            <p>{contactSection.blurb}</p>
            <a href={`mailto:${contact.email}`} className="contact-email">
              {contact.email}
            </a>
            <p className="contact-place">{contact.address}</p>
            <SocialLinks className="d-flex gap-3 m-0" />
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <input type="text" name="name" placeholder="Name*" value={form.name} onChange={update} required />
            <input
              type="email"
              name="email"
              placeholder="Email address*"
              value={form.email}
              onChange={update}
              required
            />
            <textarea
              name="message"
              placeholder="Write your message here"
              rows={5}
              value={form.message}
              onChange={update}
              required
            />

            {/* Honeypot: hidden from people and screen readers */}
            <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
              <label>
                Leave this empty
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form._gotcha}
                  onChange={update}
                />
              </label>
            </div>

            <button type="submit" className="btn-pill btn-pill-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            <div aria-live="polite">
              {status === 'success' && <p className="form-note">Thanks! Your message was sent, and I’ll reply soon.</p>}
              {status === 'error' && (
                <p className="form-note">
                  Sorry, that didn’t send. Please email me directly at{' '}
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="footer-line">
          <span>
            © {copyrightYear} {name}. All rights reserved.
          </span>
          <span>
            Original template by{' '}
            <a href="https://templatesjungle.com/" target="_blank" rel="noreferrer">
              TemplatesJungle
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
