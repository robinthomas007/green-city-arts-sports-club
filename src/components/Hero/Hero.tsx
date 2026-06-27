import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Eye } from 'lucide-react'
import { club } from '@/data/club'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { fadeInUp, staggerContainer } from '@/utils/motion'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-cream to-cream">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden />

      <div className="container-px relative grid items-center gap-12 pb-8 pt-14 sm:pt-20 lg:grid-cols-2 lg:gap-8 lg:pb-16 lg:pt-24">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          <motion.span variants={fadeInUp} className="eyebrow">
            <Sparkles className="h-4 w-4" />
            Kannannumon · Perunad · Ranny · Kerala
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Green City
            <span className="block text-primary-600">Arts &amp; Sports Club</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600"
          >
            “{club.tagline}.”
          </motion.p>

          <motion.p variants={fadeInUp} className="mt-3 max-w-xl text-base text-gray-500">
            A small village family of around 20 friends — celebrating Onam, sport, art
            and the quiet joy of helping our neighbours.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/activities" size="lg" icon={ArrowRight} iconPosition="right">
              Explore Activities
            </ButtonLink>
            <ButtonLink to="/vision" size="lg" variant="secondary" icon={Eye}>
              Our Vision
            </ButtonLink>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-[2rem] bg-white p-4 shadow-soft-lg ring-1 ring-black/5 sm:p-6">
            <div className="absolute -left-4 -top-4 z-10 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-soft ring-1 ring-black/5">
              <Logo size={32} />
              <span className="text-sm font-semibold text-primary-700">Est. by friends</span>
            </div>
            <img
              src="/images/hero-village.jpg"
              alt="Lush green hills and a village road near Perunad, Ranny, Kerala"
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
              className="aspect-[16/11] w-full rounded-2xl object-cover"
            />
            <div className="absolute -bottom-4 -right-3 z-10 animate-float rounded-2xl bg-gold px-4 py-2.5 text-sm font-semibold text-white shadow-soft">
              🌴 Onam every year
            </div>
          </div>
        </motion.div>
      </div>

      {/* Soft wave divider */}
      <svg className="block w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 40 Q 360 80 720 40 T 1440 40 V80 H0 Z" />
      </svg>
    </section>
  )
}
