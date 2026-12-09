import React from 'react'
import Logo from '../ui/Logo'
import { navLinks } from '../../config/footer'
import { contactEmail, contactPhone, contactPhoneHref } from '../../config/contact'

const headingClass = 'text-xs font-semibold uppercase tracking-[0.14em] text-ink-3'
const linkClass = 'text-sm text-ink-2 hover:text-ink transition-colors'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 px-3 pb-3 md:px-6 md:pb-6">
      <div className="glass-strong mx-auto max-w-6xl rounded-3xl">
        <div className="grid gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:px-10">
          <div>
            <a href="#top" className="inline-block" aria-label="OptiPhys — back to top">
              <Logo size={52} />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-2">
              Engineering Sophisticated Efficiency. We transform chaotic operations into streamlined, automated systems.
            </p>
          </div>
          <div>
            <p className={headingClass}>Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={href}><a href={href} className={linkClass}>{label}</a></li>
              ))}
              <li><a href="/contact" className={linkClass}>Contact</a></li>
            </ul>
          </div>
          <div>
            <p className={headingClass}>Legal</p>
            <ul className="mt-4 space-y-2.5">
              <li><a href="/privacy" className={linkClass}>Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <p className={headingClass}>Office</p>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ink-2">
              Hyderabad, Telangana<br />India
            </address>
            <a href={contactPhoneHref} className="mt-3 block font-mono text-sm text-ink hover:underline">
              {contactPhone}
            </a>
            <a href={`mailto:${contactEmail}`} className="mt-1 block text-sm text-ink-2 hover:underline">
              {contactEmail}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-1 border-t border-black/[0.06] px-6 py-5 text-xs text-ink-3 sm:flex-row sm:justify-between md:px-10">
          <span>© {new Date().getFullYear()} OptiPhys</span>
          <span>Engineering Sophisticated Efficiency.</span>
        </div>
      </div>
    </footer>
  )
}
