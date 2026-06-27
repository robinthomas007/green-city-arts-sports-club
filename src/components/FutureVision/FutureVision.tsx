import { motion } from 'framer-motion'
import { Sprout, MapPin } from 'lucide-react'
import { visionCards } from '@/data/vision'
import { Section } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { IconBadge } from '@/components/ui/IconBadge'
import { VillageScene } from '@/components/ui/VillageScene'
import { fadeInUp, staggerContainer, revealOnce } from '@/utils/motion'

export function FutureVision() {
  return (
    <Section id="vision" tone="green">
      {/* Headline + illustration */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={fadeInUp} {...revealOnce}>
          <span className="eyebrow">
            <Sprout className="h-4 w-4" />
            Our Dream Project
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            A permanent home for our community
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-700">
            Our dream is to purchase approximately{' '}
            <span className="font-semibold text-primary-700">10 cents of land</span> and
            build a permanent community club space for future generations — a place to
            gather, play, read and grow together.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-card">
            <MapPin className="h-4 w-4 text-primary-600" />
            Imagined for our village in Kannannumon, Perunad
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          {...revealOnce}
          className="rounded-[2rem] bg-white p-4 shadow-soft-lg ring-1 ring-black/5 sm:p-6"
        >
          <VillageScene className="rounded-2xl" />
          <p className="mt-3 text-center text-xs font-medium text-gray-500">
            Conceptual illustration of our future club grounds
          </p>
        </motion.div>
      </div>

      {/* Vision cards */}
      <motion.div
        variants={staggerContainer}
        {...revealOnce}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visionCards.map((card, i) => (
          <motion.div key={card.title} variants={fadeInUp}>
            <Card hover className="h-full bg-white">
              <IconBadge icon={card.icon} accent={i % 2 === 0 ? 'green' : 'gold'} />
              <h3 className="mt-5 text-lg font-semibold">{card.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {card.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                    {f}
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
