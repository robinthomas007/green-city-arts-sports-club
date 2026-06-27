import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/utils/motion'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  icon?: LucideIcon
}

/** Compact hero banner shown at the top of inner pages. */
export function PageHeader({ eyebrow, title, description, icon: Icon }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-cream to-cream">
      <div className="pointer-events-none absolute -left-20 -top-16 h-64 w-64 rounded-full bg-primary-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="container-px relative py-14 text-center sm:py-20 lg:py-24"
      >
        {eyebrow && (
          <motion.span variants={fadeInUp} className="eyebrow">
            {Icon && <Icon className="h-4 w-4" />}
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          variants={fadeInUp}
          className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg"
          >
            {description}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
