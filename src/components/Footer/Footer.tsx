import { Link } from 'react-router-dom'
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { club, fullAddress } from '@/data/club'
import { Logo } from '@/components/ui/Logo'

const socials = [
  { icon: Facebook, href: club.social.facebook, label: 'Facebook' },
  { icon: Instagram, href: club.social.instagram, label: 'Instagram' },
  { icon: Youtube, href: club.social.youtube, label: 'YouTube' },
]

export function Footer() {
  const year = 2026 // static build — keep deterministic

  return (
    <footer className="bg-primary-900 text-primary-100">
      <div className="container-px grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <Logo size={48} />
            <span className="font-display text-lg font-bold text-white">
              {club.name}
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-200">
            {club.tagline}. A small village community from Kannannumon, Perunad —
            celebrating togetherness, one Onam at a time.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav aria-label="Footer">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-primary-200 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Reach Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <span className="text-primary-200">{fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <a href={`tel:${club.contact.phone}`} className="text-primary-200 hover:text-white">
                {club.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <a href={`mailto:${club.contact.email}`} className="break-all text-primary-200 hover:text-white">
                {club.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-2 py-6 text-xs text-primary-300 sm:flex-row">
          <p>
            © {year} {club.name}. All rights reserved.
          </p>
          <p>Made with ♥ for our village community.</p>
        </div>
      </div>
    </footer>
  )
}
