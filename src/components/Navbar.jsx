import { useEffect, useState } from 'react'
import Offcanvas from 'react-bootstrap/Offcanvas'
import Icon from './Icon'
import SocialLinks from './SocialLinks'
import resume from '../data/resume'

// `bar: true` links also appear in the top bar on wide screens; every link is in the menu.
const LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Skills', href: '#about', bar: true },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#works', bar: true },
  { label: 'Testimonials', href: '#testimonial' },
  { label: 'Experience', href: '#education', bar: true },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { handle, name, title, contact, testimonials } = resume

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = LINKS.filter((l) => l.href !== '#testimonial' || testimonials.length > 0)

  return (
    <header className={`topbar${scrolled ? ' topbar-scrolled' : ''}`}>
      <nav className="topbar-inner">
        <a href="#hero" className="brand">
          <span className="brand-name">{handle || name}</span>
          {title && <span className="brand-sub d-none d-md-inline">{title}</span>}
        </a>

        <ul className="topbar-links">
          {links
            .filter((l) => l.bar)
            .map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
        </ul>

        <div className="topbar-actions">
          <a href="#contact" className="btn-pill btn-pill-primary btn-pill-sm">
            Contact me
          </a>
          <button
            className="menu-btn"
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" size={26} />
          </button>
        </div>

        <Offcanvas show={open} onHide={() => setOpen(false)} placement="end">
          <Offcanvas.Header closeButton className="p-4" />
          <Offcanvas.Body className="d-flex flex-column justify-content-between">
            <ul className="menu-list">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div>
              <SocialLinks className="d-flex gap-3 mb-3 m-0" />
              <a href={`mailto:${contact.email}`} className="menu-email">
                <Icon name="envelope" size={20} /> {contact.email}
              </a>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </nav>
    </header>
  )
}
