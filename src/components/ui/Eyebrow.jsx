import React from 'react'

/** Small uppercase label with a short amber rule in front (Gemstech style). */
const Eyebrow = ({ children, className = '' }) => (
  <p className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-2 ${className}`}>
    <span className="h-px w-6 bg-amber" aria-hidden="true" />
    {children}
  </p>
)

export default Eyebrow
