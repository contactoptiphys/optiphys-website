import React from 'react'
import Card from '../ui/Card'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import SectionHead from '../ui/SectionHead'
import { solutions } from '../../config/solutions'

const SolutionCard = ({ solution }) => (
  <Card className="relative h-full flex flex-col p-7 hover:-translate-y-1">
    {/* Icon */}
    <div className="w-12 h-12 rounded-2xl border border-black/[0.06] bg-white/70 flex items-center justify-center mb-6">
      <Icon name={solution.icon} size={24} color="#17191e" />
    </div>

    {/* Title & Description */}
    <h3 className="text-xl font-semibold tracking-tight text-ink mb-2">
      {solution.title}
    </h3>
    <p className="text-[15px] leading-relaxed text-ink-2 mb-6">
      {solution.description}
    </p>

    {/* Metrics */}
    <dl className="grid grid-cols-2 gap-4 pt-6 mt-auto border-t border-black/[0.06]">
      {solution.metrics.map((metric, i) => (
        <div key={i}>
          <dd className="font-mono text-3xl font-medium tracking-tight text-ink">
            {metric.value}
          </dd>
          <dt className="mt-1.5 text-sm leading-snug text-ink-2">
            {metric.label}
          </dt>
        </div>
      ))}
    </dl>
  </Card>
)

const SolutionsSection = ({ onCtaClick }) => {
  return (
    <section
      id="solutions"
      className="relative mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24"
    >
      <div className="glass-strong overflow-hidden rounded-[2rem]">
        <div className="p-7 md:p-12">
          <SectionHead
            eyebrow="Solutions"
            title={<>Tailored to <span className="marker">your industry.</span></>}
            intro="Pre-engineered playbooks we adapt to your stack. Each one ships with benchmarks, dashboards, and a dedicated success manager."
          />

          {/* Solutions Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={onCtaClick}>
              See If We Fit Your Stack <Icon name="arrow_forward" size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection
