import React from 'react'
import Eyebrow from './Eyebrow'

/**
 * Section heading: eyebrow + big title on the left, intro text on the right (desktop).
 * Wrap a phrase of `title` in <span className="marker"> for the amber highlighter.
 */
const SectionHead = ({ eyebrow, title, intro, as: Heading = 'h2' }) => (
  <div className="text-halo grid gap-5 md:grid-cols-2 md:items-end">
    <div>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-ink md:text-[2.75rem]">
        {title}
      </Heading>
    </div>
    {intro ? (
      <p className="text-haze max-w-lg text-[15px] leading-relaxed text-ink-2 md:justify-self-end">{intro}</p>
    ) : null}
  </div>
)

export default SectionHead
