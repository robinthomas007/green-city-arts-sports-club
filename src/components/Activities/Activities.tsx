import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { activities } from '@/data/activities'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { IconBadge } from '@/components/ui/IconBadge'
import { fadeInUp, staggerContainer, revealOnce } from '@/utils/motion'
import { cn } from '@/utils/cn'

export function Activities() {
  return (
    <Section id="activities" tone="cream">
      <SectionHeading
        eyebrow="What We Do"
        title="Our Activities"
        description="Through the year we come together for sport, art and service — the three threads that hold our little community together."
      />

      <motion.div
        variants={staggerContainer}
        {...revealOnce}
        className="mt-12 grid gap-6 lg:grid-cols-3"
      >
        {activities.map((category) => (
          <motion.div key={category.id} variants={fadeInUp}>
            <Card hover className="flex h-full flex-col">
              <IconBadge icon={category.icon} accent={category.accent} />
              <h3 className="mt-5 text-xl font-bold">{category.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {category.description}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-black/5 pt-5">
                {category.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <span
                      className={cn(
                        'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                        category.accent === 'green'
                          ? 'bg-primary-100 text-primary-700'
                          : 'bg-gold/15 text-gold-dark',
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
