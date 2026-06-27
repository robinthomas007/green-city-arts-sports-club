import { MessageCircle } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Contact } from '@/components/Contact/Contact'
import { useSeo } from '@/hooks/useSeo'

export default function ContactPage() {
  useSeo({
    title: 'Contact',
    description:
      'Reach Green City Arts & Sports Club in Kannannumon, Perunad, Ranny, Pathanamthitta, Kerala — by phone, WhatsApp or email.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Say Hello"
        icon={MessageCircle}
        title="We would love to hear from you"
        description="Join us, support a cause, or just say namaskaram — call, message or drop by anytime."
      />
      <Contact />
    </>
  )
}
