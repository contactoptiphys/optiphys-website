import React, { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import Eyebrow from '../ui/Eyebrow'
import { automations } from '../../config/automations'
import {
  contactEmail, contactPhone, contactPhoneHref,
  contactLimits, emptyContact, validateContact,
} from '../../config/contact'

const INPUT_CLASSES = 'w-full h-11 rounded-xl border border-black/[0.1] bg-white/80 px-4 text-[15px] text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none'
const LABEL_CLASSES = 'block text-sm font-medium text-ink mb-1.5'

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Smith', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@company.com', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', autoComplete: 'tel' },
  { name: 'company', label: 'Company Name', type: 'text', placeholder: 'Acme Corp', autoComplete: 'organization' },
]

function FieldError({ name, error }) {
  if (!error) return null
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-danger">
      <Icon name="error" size={14} />
      {error}
    </p>
  )
}

const ContactPage = () => {
  const [formState, setFormState] = useState(emptyContact)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)
  const confirmationRef = useRef(null)
  const focusFormOnReset = useRef(false)

  useEffect(() => {
    if (submitted) confirmationRef.current?.focus()
    if (!submitted && focusFormOnReset.current) {
      focusFormOnReset.current = false
      formRef.current?.elements.namedItem('name')?.focus()
    }
  }, [submitted])

  const handleChange = ({ target: { name, value } }) => {
    setFormState((previous) => ({ ...previous, [name]: value }))
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }))
    if (submitError) setSubmitError('')
  }

  const showErrors = (fieldErrors) => {
    setErrors(fieldErrors)
    formRef.current?.elements.namedItem(Object.keys(fieldErrors)[0])?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const { data, errors: fieldErrors } = validateContact(formState)
    if (Object.keys(fieldErrors).length) {
      showErrors(fieldErrors)
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(18000),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok !== true) {
        if (response.status === 400 && result?.errors) {
          setErrors(result.errors)
        }
        setSubmitError(result?.error || 'We could not confirm receipt of your request.')
        return
      }
      setSubmitted(true)
    } catch {
      setSubmitError('We could not confirm receipt of your request.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main id="main-content" tabIndex={-1} className="min-h-screen flex items-center justify-center px-4 md:px-6">
        <div className="glass-strong max-w-2xl mx-auto text-center rounded-3xl p-10 md:p-14">
          <div className="w-20 h-20 rounded-full bg-amber/90 flex items-center justify-center mx-auto mb-6">
            <Icon name="check_circle" size={40} color="#17191e" />
          </div>
          <h1 ref={confirmationRef} tabIndex={-1} className="text-3xl md:text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-ink mb-4">
            Inquiry <span className="marker">received.</span>
          </h1>
          <p className="text-lg leading-relaxed text-ink-2 mb-8">
            Thanks for contacting OptiPhys. We’ll follow up about your automation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                focusFormOnReset.current = true
                setSubmitted(false)
                setFormState(emptyContact)
                setErrors({})
              }}
            >
              Send Another Inquiry
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header — floating glass bar, same as the landing page */}
      <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
        <div className="glass-bar mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 rounded-2xl pl-2 pr-3 sm:pr-4">
          <a href="/" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-2 hover:bg-black/[0.04] hover:text-ink transition-colors">
            <Icon name="arrow_back" size={18} />
            Back
          </a>
          <Logo size={48} />
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side - Company Info */}
          <div className="flex flex-col justify-center">
            <div className="glass p-8 md:p-10 rounded-3xl">
              <Eyebrow>Contact</Eyebrow>
              <h1 className="mt-4 text-3xl md:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-ink mb-4">
                Get in <span className="marker">touch.</span>
              </h1>
              <p className="text-[15px] leading-relaxed text-ink-2 mb-8">
                Ready to automate your business? Let's discuss how OptiPhys can help streamline your operations.
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-amber/90 flex items-center justify-center flex-shrink-0">
                    <Icon name="mail" size={20} color="#17191e" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 mb-1">Email Us</p>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-[15px] text-ink hover:underline"
                    >
                      {contactEmail}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-amber/90 flex items-center justify-center flex-shrink-0">
                    <Icon name="phone" size={20} color="#17191e" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 mb-1">Call Us</p>
                    <a href={contactPhoneHref} className="font-mono text-[15px] text-ink hover:underline">{contactPhone}</a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-amber/90 flex items-center justify-center flex-shrink-0">
                    <Icon name="location_on" size={20} color="#17191e" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 mb-1">Location</p>
                    <p className="text-[15px] text-ink">
                      Hyderabad, Telangana<br />
                      India
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="rule-line my-8" aria-hidden="true" />

              {/* Company tagline */}
              <p className="text-[15px] text-ink-2 italic">
                "Streamlining businesses with intelligent automation solutions."
              </p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div>
            <div className="glass-strong p-8 md:p-10 rounded-3xl">
              <h2 className="text-2xl font-semibold tracking-tight text-ink mb-6">
                Tell Us What You Need
              </h2>

              <form ref={formRef} method="post" onSubmit={handleSubmit} noValidate>
                <fieldset className="space-y-5" disabled={isSubmitting}>
                  {fields.map(({ name, label, required, ...inputProps }) => (
                    <div key={name}>
                      <label htmlFor={name} className={LABEL_CLASSES}>
                        {label}{required && <span className="text-danger"> *</span>}
                      </label>
                      <input
                        {...inputProps}
                        id={name}
                        name={name}
                        required={required}
                        maxLength={contactLimits[name]}
                        value={formState[name]}
                        onChange={handleChange}
                        className={INPUT_CLASSES}
                        aria-invalid={Boolean(errors[name])}
                        aria-describedby={errors[name] ? `${name}-error` : undefined}
                      />
                      <FieldError name={name} error={errors[name]} />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="service" className={LABEL_CLASSES}>
                      Service Interested In <span className="text-danger">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formState.service}
                      onChange={handleChange}
                      className={INPUT_CLASSES}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                    >
                      <option value="" disabled>Select a service...</option>
                      {automations.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
                    </select>
                    <FieldError name="service" error={errors.service} />
                  </div>
                  <p className="text-sm text-ink-2">
                    We use these details to respond to your inquiry.{' '}
                    <a href="/privacy" className="underline">Privacy Policy</a>
                  </p>
                  {submitError && (
                    <p role="alert" className="rounded-xl border border-danger/20 bg-danger-soft p-3 text-sm text-danger">
                      {submitError}{' '}
                      <a href={`mailto:${contactEmail}`} className="underline">Email us directly</a>.
                    </p>
                  )}
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending…' : 'Send inquiry'}
                  </Button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ContactPage
