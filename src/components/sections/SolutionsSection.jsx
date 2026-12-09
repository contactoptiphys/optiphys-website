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
    <p className="text-[15px] leading-relaxed text-ink-2">
      {solution.description}
    </p>

  </Card>
)

const SolutionsSection = () => {
  return (
    <section
      className="relative mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24"
    >
      <div className="glass-strong overflow-hidden rounded-[2rem]">
        <div className="p-7 md:p-12">
          <SectionHead
            eyebrow="Solutions"
            title={<>Tailored to <span className="marker">your industry.</span></>}
            intro="We adapt automation workflows to your team, tools, and existing processes."
          />

          {/* Solutions Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact" variant="primary" size="lg">
              See If We Fit Your Stack <Icon name="arrow_forward" size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection
