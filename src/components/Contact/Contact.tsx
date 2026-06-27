import { motion } from 'framer-motion'
import { MapPin, ExternalLink, ArrowUpRight } from 'lucide-react'
import { contactMethods } from '@/data/contact'
import { club } from '@/data/club'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { IconBadge } from '@/components/ui/IconBadge'
import { fadeInUp, staggerContainer, revealOnce } from '@/utils/motion'

/** True for links that should open in a new tab (anything not tel:/mailto:). */
const isExternal = (href: string) => href.startsWith('http')

export function Contact() {
  return (
    <Section id="contact" tone="white">
      <SectionHeading
        eyebrow="Say Hello"
        title="Get in Touch"
        description="Want to join us, support a cause or just say namaskaram? We would love to hear from you — drop by, call or message anytime."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch">
        {/* Address + contact methods */}
        <motion.div
          variants={staggerContainer}
          {...revealOnce}
          className="flex flex-col gap-5"
        >
          <motion.div
            variants={fadeInUp}
            className="rounded-3xl bg-primary-50 p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <IconBadge icon={MapPin} />
              <div>
                <h3 className="font-display text-lg font-bold text-gray-900">
                  {club.name}
                </h3>
                <address className="mt-2 not-italic leading-relaxed text-gray-600">
                  {club.address.line1}, {club.address.line2}
                  <br />
                  {club.address.line3}, {club.address.district}
                  <br />
                  {club.address.state} - {club.address.pin}
                </address>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {contactMethods.map((method) => {
              const external = isExternal(method.href)
              return (
                <motion.a
                  key={method.label}
                  variants={fadeInUp}
                  href={method.href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group flex items-center gap-4 rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg hover:ring-primary-100"
                >
                  <IconBadge icon={method.icon} accent="green" className="h-12 w-12 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      {method.label}
                    </span>
                    <span className="block truncate font-medium text-gray-800">
                      {method.value}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-gray-300 transition-colors group-hover:text-primary" />
                </motion.a>
              )
            })}
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          variants={fadeInUp}
          {...revealOnce}
          className="flex flex-col overflow-hidden rounded-3xl shadow-card ring-1 ring-black/5"
        >
          <iframe
            title={`Map showing ${club.name} location in Perunad, Ranny`}
            src={club.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full grow border-0 lg:h-full"
            allowFullScreen
          />
          <a
            href={club.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white px-4 py-4 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
          >
            Open in Google Maps
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </Section>
  )
}
