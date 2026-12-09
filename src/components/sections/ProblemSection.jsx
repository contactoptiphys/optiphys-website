import React, { useLayoutEffect, useRef, useState } from 'react'
import Card from '../ui/Card'
import Icon from '../ui/Icon'
import SectionHead from '../ui/SectionHead'

const problemCards = [
  {
    id: 1,
    icon: 'forum',
    iconColor: '#17191e',
    title: 'Answering Same Questions',
    description: 'Endless loops of repetitive customer inquiries draining support resources.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'AI-powered chatbots answer common customer questions 24/7',
        'Provide instant information about services, pricing, and availability',
        'Reduce repetitive support work so the team focuses on higher-value tasks',
      ],
    },
  },
  {
    id: 2,
    icon: 'keyboard',
    iconColor: '#17191e',
    title: 'Manual Data Entry',
    description: 'Copy-pasting data between CRMs, sheets, and marketing platforms.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'Automate data collection and transfer between forms, spreadsheets, and CRMs',
        'Capture information automatically and keep systems updated',
        'Reduce repetitive manual entry and eliminate human errors',
      ],
    },
  },
  {
    id: 3,
    icon: 'notification_important',
    iconColor: '#17191e',
    title: 'Missed Follow-ups',
    description: 'Leads slipping through the cracks due to forgotten manual outreach.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'Automatically capture new leads and organize their information',
        'Trigger notifications and reminders for the sales team',
        'Automate follow-up workflows so leads are less likely to be forgotten',
      ],
    },
  },
  {
    id: 4,
    icon: 'sync_problem',
    iconColor: '#17191e',
    title: 'Disconnected Tools',
    description: 'Software stack that doesn\'t communicate, creating data silos.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'Connect different tools and automate information flow between them',
        'Create workflows where an action in one system triggers another',
        'Reduce data silos and eliminate unnecessary manual transfers',
      ],
    },
  },
  {
    id: 5,
    icon: 'hourglass_empty',
    iconColor: '#17191e',
    title: 'Slow Response Times',
    description: 'Delayed reactions to critical business events affecting customer satisfaction.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'Automate repetitive responses and time-sensitive workflows',
        'Use AI chatbots and notifications to respond instantly',
        'Ensure important events trigger the right action without delay',
      ],
    },
  },
  {
    id: 6,
    icon: 'analytics',
    iconColor: '#17191e',
    title: 'Inaccurate Reporting',
    description: 'Decisions based on outdated or manually compiled, error-prone data.',
    solution: {
      heading: 'How We Solve It',
      bullets: [
        'Automatically collect and organize data from relevant sources',
        'Keep reports updated through automated workflows',
        'Reduce manual data handling and improve reliability',
      ],
    },
  },
]

const ProblemCard = ({ card, index }) => {
  const [isFlipped, setIsFlipped] = useState(false)

  const frontButton = useRef(null)
  const backButton = useRef(null)
  const moveFocus = useRef(false)
  const handleFlip = () => {
    moveFocus.current = true
    setIsFlipped((flipped) => !flipped)
  }
  useLayoutEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    const button = isFlipped ? backButton.current : frontButton.current
    button.focus({ preventScroll: true })
  }, [isFlipped])
  const number = String(index + 1).padStart(2, '0')

  return (
    <div className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
      <div className="flip-card-inner">
        {/* Front Side */}
        <div className="flip-card-front" inert={isFlipped ? '' : undefined}>
          <Card solid hover={false} className="h-full">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-5 flex-shrink-0">
                <div className="w-12 h-12 rounded-2xl border border-black/[0.06] bg-white/70 flex items-center justify-center">
                  <Icon name={card.icon} size={24} color={card.iconColor} />
                </div>
                <span className="font-mono text-xs text-ink-3">{number}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-ink mb-2">
                {card.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-ink-2 flex-1">
                {card.description}
              </p>
              <div className="pt-4 border-t border-black/[0.06] flex-shrink-0">
                <button
                  ref={frontButton}
                  type="button"
                  onClick={handleFlip}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline rounded-full"
                  aria-label={`Learn more about solving ${card.title}`}
                >
                  Learn more <Icon name="arrow_forward" size={16} />
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Back Side */}
        <div className="flip-card-back" inert={isFlipped ? undefined : ''}>
          <Card solid hover={false} className="h-full">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-3 mb-4 flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-amber/90 flex items-center justify-center">
                  <Icon name="lightbulb" size={18} color="#17191e" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {card.solution.heading}
                </h3>
              </div>
              <ul className="space-y-2.5 flex-1">
                {card.solution.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-ink-2">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-black/[0.06] flex-shrink-0">
                <button
                  ref={backButton}
                  type="button"
                  onClick={handleFlip}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline rounded-full"
                  aria-label="Back to problem"
                >
                  <Icon name="arrow_back" size={16} /> Back to problem
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

const ProblemSection = () => {
  return (
    <section
      className="relative mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24"
    >
      <div className="mb-12">
        <SectionHead
          eyebrow="The problem"
          title={<>Your team shouldn't spend hours doing <span className="marker">repetitive work.</span></>}
          intro="The silent killers of productivity and growth."
        />
      </div>

      {/* Problem Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {problemCards.map((card, index) => (
          <ProblemCard key={card.id} card={card} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ProblemSection
