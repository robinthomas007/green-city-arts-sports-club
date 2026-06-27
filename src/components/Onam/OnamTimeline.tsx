import { motion } from 'framer-motion'
import { onamPhases } from '@/data/onam'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { IconBadge } from '@/components/ui/IconBadge'
import { fadeInUp, revealOnce } from '@/utils/motion'
import { cn } from '@/utils/cn'

export function OnamTimeline() {
  return (
    <Section id="onam" tone="white">
      <SectionHeading
        eyebrow="Our Biggest Day"
        title="Annual Onam Celebration"
        description="From the first flower of the pookalam to the last song of the Ganamela, Onam is the day our whole village comes home."
      />

      <div className="relative mt-14">
        {/* Vertical line (desktop) */}
        <div
          className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary-200 via-gold/40 to-primary-200 lg:block"
          aria-hidden
        />

        <ol className="space-y-10 lg:space-y-16">
          {onamPhases.map((phase, i) => {
            const flip = i % 2 === 1
            return (
              <motion.li
                key={phase.id}
                variants={fadeInUp}
                {...revealOnce}
                className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-16"
              >
                {/* Timeline dot */}
                <span
                  className="absolute left-1/2 top-1/2 z-10 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-cream lg:block"
                  aria-hidden
                />

                {/* Text */}
                <div className={cn(flip && 'lg:order-2', 'lg:px-4')}>
                  <div className="flex items-center gap-4">
                    <IconBadge icon={phase.icon} accent={i === 1 ? 'gold' : 'green'} />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-gold-dark">
                        {phase.time}
                      </p>
                      <h3 className="text-xl font-bold">{phase.title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {phase.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {phase.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image placeholder */}
                <div className={cn(flip && 'lg:order-1')}>
                  <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-black/5">
                    <img
                      src={phase.image}
                      alt={`${phase.time}: ${phase.title}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
