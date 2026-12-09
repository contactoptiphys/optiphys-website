import React from 'react'
import Button from '../ui/Button'
import { contactEmail } from '../../config/contact'

export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-screen max-w-3xl px-4 py-12 md:px-6">
      <Button href="/" variant="secondary">Back to Home</Button>
      <article className="glass-strong mt-6 space-y-5 rounded-3xl p-8 text-ink-2 md:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Privacy Policy</h1>
        <p>
          When you use the contact form, OptiPhys receives your name, email address, and selected
          service. You can also provide a phone number and company name. We use this information
          to respond to your inquiry and discuss the services you requested.
        </p>
        <p>
          Cloudflare hosts the site and processes form requests. Contact submissions are stored in
          Google Sheets. The site loads fonts from Google, and the WhatsApp link opens WhatsApp
          if you choose to use it.
        </p>
        <p>
          To ask about your submission or request a correction or deletion, email{' '}
          <a className="font-medium text-ink underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>.
        </p>
      </article>
    </main>
  )
}
