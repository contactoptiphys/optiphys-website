import React from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { scrollToId } from '../../hooks/useSmoothScroll'

const HeroSection = () => {
  const handleExploreWorkflows = () => {
    scrollToId('what-we-automate', 80)
  }

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-4 md:px-6 pt-20 md:pt-28 pb-24"
    >
      {/* Text block — centred, slogan on two lines */}
      <div className="text-halo mx-auto flex max-w-5xl flex-col items-center text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-2">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
          Business automation · Hyderabad, India
        </span>

        <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          <span className="block">Work smarter.</span>
          <span className="block">
            <span className="marker">Let automation handle the rest.</span>
          </span>
        </h1>

        <p className="text-haze mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
          Every copy-paste, follow-up and routine reply costs hours your team never gets back. We automate that work, so your people can focus on growth.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button variant="primary" size="lg" onClick={handleExploreWorkflows}>
            Explore Workflows <Icon name="arrow_forward" size={18} />
          </Button>
        </div>
      </div>

      {/* Hero Transformation Diagram */}
      <div className="glass-strong relative mt-20 w-full overflow-hidden rounded-3xl p-8">
        {/* Workflow line (decorative) */}
        <div className="absolute top-1/2 left-0 w-full rule-line" aria-hidden="true" />

        {/* Diagram Content */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:h-64 py-4 md:py-0">
          {/* Manual Side */}
          <div className="flex-1 flex flex-col items-center">
            <span className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
              Manual Work
            </span>
            <div className="flex gap-4">
              <Icon name="description" size={32} color="#7c828d" />
              <Icon name="schedule" size={32} color="#7c828d" />
              <Icon name="warning" size={32} color="#7c828d" />
            </div>
          </div>

          {/* Engine */}
          <div className="relative flex h-32 w-32 flex-shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white shadow-[0_18px_40px_-20px_rgba(23,25,30,0.35)]">
            <div
              className="absolute inset-2 rounded-full border-2 border-amber border-t-transparent animate-[spin_10s_linear_infinite] motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span className="font-mono text-xl font-medium tracking-tight text-ink">
              FLOW
            </span>
          </div>

          {/* Automated Side */}
          <div className="flex-1 flex flex-col items-center">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              Automated System
            </span>
            <div className="flex gap-4">
              <Icon name="check_circle" size={32} color="#17191e" />
              <Icon name="trending_up" size={32} color="#17191e" />
              <Icon name="bolt" size={32} color="#17191e" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
