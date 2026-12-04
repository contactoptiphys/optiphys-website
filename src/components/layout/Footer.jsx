import React from 'react'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import { footerLinks } from '../../config/footer'
import { scrollToId } from '../../hooks/useSmoothScroll'

const Footer = ({ onContact }) => {
  const handleLinkClick = (e, link) => {
    if (link.action === 'contact') {
      e.preventDefault()
      if (onContact) onContact()
      return
    }
    if (link.href && link.href.startsWith('#') && link.href.length > 1) {
      e.preventDefault()
      scrollToId(link.href.slice(1), 80)
    }
  }

  const headingClass = 'text-xs font-semibold uppercase tracking-[0.14em] text-ink-3'
  const linkClass = 'text-sm text-ink-2 hover:text-ink transition-colors cursor-pointer'

  return (
    <footer className="relative z-10 mt-24 px-3 pb-3 md:px-6 md:pb-6">
      <div className="glass-strong mx-auto max-w-6xl rounded-3xl">
        <div className="grid gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:px-10">
          {/* Brand Column */}
          <div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="inline-block"
              aria-label="OptiPhys — back to top"
            >
              <Logo size={52} />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-2">
              Engineering Sophisticated Efficiency. We transform chaotic operations into streamlined, automated systems.
            </p>
            {footerLinks.social.length > 0 && (
              <div className="mt-6 flex gap-2">
                {footerLinks.social.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-2 hover:text-ink"
                    aria-label={link.label}
                  >
                    <Icon name={link.icon} size={20} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div>
            <p className={headingClass}>Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a href={link.href || '#'} onClick={(e) => handleLinkClick(e, link)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <p className={headingClass}>Legal</p>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link)} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className={headingClass}>Office</p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ink-2">
              Hyderabad, Telangana
              <br />
              India
            </address>
            <a href="tel:+917842363232" className="mt-3 block font-mono text-sm text-ink hover:underline">
              +91 78423 63232
            </a>
            <a href="mailto:contact.optiphys@gmail.com" className="mt-1 block text-sm text-ink-2 hover:text-ink">
              contact.optiphys@gmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-1 border-t border-black/[0.06] px-6 py-5 text-xs text-ink-3 sm:flex-row sm:justify-between md:px-10">
          <span>© {new Date().getFullYear()} OptiPhys</span>
          <span>Engineering Sophisticated Efficiency.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
