import React from 'react'

/**
 * Fixed light backdrop behind everything (Gemstech-style):
 * a soft white → cool-grey radial wash, a faint blueprint grid that fades
 * towards the edges, and a warm amber glow top-right.
 * Sits below the cinematic SVG animation (-z-20 vs -z-10). Decorative only.
 */
const BackgroundEffects = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,#ffffff_0%,#f6f7f9_45%,#eceff3_100%)]" />
      <div className="site-grid absolute inset-0" />
      <div className="absolute right-[-10%] top-[8%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(245,179,1,0.18)_0%,rgba(245,179,1,0)_70%)] lg:right-[6%]" />
    </div>
  )
}

export default BackgroundEffects
