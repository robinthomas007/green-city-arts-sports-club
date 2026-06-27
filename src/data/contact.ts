import { Phone, MessageCircle, Mail } from 'lucide-react'
import type { ContactMethod } from '@/types'
import { club } from './club'

export const contactMethods: ContactMethod[] = [
  {
    icon: Phone,
    label: 'Call us',
    value: club.contact.phoneDisplay,
    href: `tel:${club.contact.phone}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: club.contact.whatsapp,
    href: club.contact.whatsappLink,
  },
  {
    icon: Mail,
    label: 'Email',
    value: club.contact.email,
    href: `mailto:${club.contact.email}`,
  },
]
