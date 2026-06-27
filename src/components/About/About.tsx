import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { aboutCards, aboutStats } from '@/data/about'
import { club } from '@/data/club'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { IconBadge } from '@/components/ui/IconBadge'
import { fadeInUp, staggerContainer, revealOnce } from '@/utils/motion'

export function About() {
  return (
    <Section id="about" tone="white">
      <SectionHeading
        eyebrow="About Us"
        title="A village family, bound by friendship"
        description="We are neighbours first and a club second — a handful of friends keeping our culture, our games and our care for one another alive."
      />

      {/* Intro: photo + narrative */}
      <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-14">
        <motion.div variants={fadeInUp} {...revealOnce} className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-soft-lg ring-1 ring-black/5">
            <img
              src="/images/about-friends.jpg"
              alt="Friends from the club standing together at sunset"
              loading="lazy"
              decoding="async"
              width={1100}
              height={733}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-2xl bg-gold px-4 py-2.5 text-sm font-semibold text-white shadow-soft sm:-right-5">
            <Heart className="h-4 w-4" aria-hidden />
            Friends since childhood
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} {...revealOnce}>
          <motion.p variants={fadeInUp} className="text-lg leading-relaxed text-gray-700">
            {club.about}
          </motion.p>
          <motion.p variants={fadeInUp} className="mt-4 leading-relaxed text-gray-600">
            What began as a few friends gathering for Onam has grown into a year-round
            promise — to celebrate together, play together, and never let a neighbour
            face hard times alone.
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        {...revealOnce}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {aboutCards.map((card, i) => (
          <motion.div key={card.title} variants={fadeInUp}>
            <Card hover className="h-full">
              <IconBadge icon={card.icon} accent={i % 2 === 0 ? 'green' : 'gold'} />
              <h3 className="mt-5 text-lg font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {card.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={fadeInUp}
        {...revealOnce}
        className="mt-12 grid gap-4 rounded-3xl bg-primary-50 p-8 sm:grid-cols-3"
      >
        {aboutStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-extrabold text-primary-600">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-gray-600">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </Section>
  )
}
