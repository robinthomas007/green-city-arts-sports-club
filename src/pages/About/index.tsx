import { Users } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { About } from '@/components/About/About'
import { useSeo } from '@/hooks/useSeo'
import { club } from '@/data/club'

export default function AboutPage() {
  useSeo({
    title: 'About',
    description: club.about,
  })

  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        icon={Users}
        title="A small village family with a big heart"
        description="Around 20 friends from Kannannumon, Perunad — keeping our culture, our games and our care for one another alive."
      />
      <About />
    </>
  )
}
