import { Trophy } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Activities } from '@/components/Activities/Activities'
import { useSeo } from '@/hooks/useSeo'

export default function ActivitiesPage() {
  useSeo({
    title: 'Activities',
    description:
      'Sports, arts & culture and social service — the activities that bring our village community together through the year.',
  })

  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        icon={Trophy}
        title="Sport, art and service, all year round"
        description="Three threads hold our little community together: friendly games, cultural celebration and standing beside our neighbours."
      />
      <Activities />
    </>
  )
}
