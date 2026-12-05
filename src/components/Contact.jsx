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

  const inputClass = 'form-control w-100 rounded-0 border-0 ps-4 py-3'

  return (
    <footer id="contact" style={{ backgroundColor: '#222222' }}>
      <div className="container">
        <div className="row padding-medium">
          <div className="offset-lg-1 col-lg-4 text-white">
            <h3 className="text-uppercase text-white">{contactSection.heading}</h3>
            <a href="#contact">
              <h3 className="text-uppercase text-white text-decoration-underline">{contactSection.cta}</h3>
            </a>
            <p>{contactSection.blurb}</p>
            <a href={`mailto:${contact.email}`} className="text-white fs-4 text-decoration-underline">
              {contact.email}
            </a>
            <p className="text-white mt-3">
              {contact.address}
            </p>
            <SocialLinks className="d-flex gap-3 m-0" />
          </div>

          <div className="offset-lg-2 col-lg-4 mt-5 mt-lg-0">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Name*"
                  className={inputClass}
                  value={form.name}
                  onChange={update}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address*"
                  className={inputClass}
                  value={form.email}
                  onChange={update}
                  required
                />
              </div>
              <div className="mb-3">
                <textarea
                  name="message"
                  placeholder="Write Your Message Here"
                  className={inputClass}
                  style={{ height: 150 }}
                  value={form.message}
                  onChange={update}
                  required
                />
              </div>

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

              <div className="d-grid">
                <button
                  type="submit"
                  className="btn btn-primary text-start ps-4 py-3"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Submit'}
                </button>
              </div>

              <div aria-live="polite" className="mt-3">
                {status === 'success' && (
                  <p className="text-white m-0">Thanks! Your message was sent, and I’ll reply soon.</p>
                )}
                {status === 'error' && (
                  <p className="text-white m-0">
                    Sorry, that didn’t send. Please email me directly at{' '}
                    <a href={`mailto:${contact.email}`} className="text-white text-decoration-underline">
                      {contact.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <hr className="text-white" />
      <div className="container py-3">
        <div className="row align-items-center">
          <div className="offset-lg-1 col-md-5 text-white copyright">
            <p className="m-0">
              © {copyrightYear} {name}. All rights reserved.
            </p>
          </div>
          <div className="col-md-5 text-white text-md-end">
            <p className="m-0">
              Template by{' '}
              <a
                href="https://templatesjungle.com/"
                target="_blank"
                rel="noreferrer"
                className="text-decoration-underline footer-link text-white"
              >
                TemplatesJungle
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
