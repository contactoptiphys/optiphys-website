import React from 'react'
import Icon from '../ui/Icon'
import SectionHead from '../ui/SectionHead'
import { processSteps } from '../../config/automations'

const ProcessStep = ({ step, isLast }) => (
  <div className="glass relative flex flex-col rounded-3xl p-7">
    {/* Icon + numbered amber badge */}
    <div className="flex items-center gap-4 mb-6">
      <div className="relative">
        <div className="w-14 h-14 rounded-2xl border border-black/[0.06] bg-white/70 flex items-center justify-center">
          <Icon name={step.icon} size={28} color="#17191e" />
        </div>
        <div className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full bg-amber/90 font-mono text-xs font-semibold text-ink">
          {step.step}
        </div>
      </div>
      <span className="h-px flex-1 bg-black/[0.08]" aria-hidden="true" />
    </div>

    {/* Title */}
    <h3 className="text-xl font-semibold tracking-tight text-ink mb-2">
      {step.title}
    </h3>

    {/* Description */}
    <p className="text-[15px] leading-relaxed text-ink-2 mb-5">
      {step.description}
    </p>

    {/* Bullets */}
    <ul className="mt-auto space-y-2.5 border-t border-black/[0.06] pt-5">
      {step.bullets.map((bullet, i) => (
        <li key={i} className="flex items-start gap-3 text-ink-2">
          <span className="material-symbols-outlined text-ink text-lg flex-shrink-0 leading-6">
            check_circle
          </span>
          <span className="text-sm leading-6">{bullet}</span>
        </li>
      ))}
    </ul>

    {/* Connector (desktop only) */}
    {!isLast && (
      <div className="hidden md:block absolute top-1/2 -right-4 w-4 rule-line" aria-hidden="true" />
    )}
  </div>
)

const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24"
    >
      <div className="mb-12">
        <SectionHead
          eyebrow="How it works"
          title={<>From chaos to <span className="marker">engineered output.</span></>}
          intro="A proven three-step engagement that turns manual operations into automated systems in weeks, not quarters."
        />
      </div>

      {/* Process Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {processSteps.map((step, index) => (
          <ProcessStep
            key={step.id}
            step={step}
            isLast={index === processSteps.length - 1}
          />
        ))}
      </div>
    </section>
  )
}

export default HowItWorksSection
