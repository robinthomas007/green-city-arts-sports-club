import { Flower2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { OnamTimeline } from '@/components/Onam/OnamTimeline'
import { useSeo } from '@/hooks/useSeo'

export default function OnamPage() {
  useSeo({
    title: 'Onam Celebration',
    description:
      'From the morning pookalam to the night Ganamela — a day-long timeline of our annual Onam celebration.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Our Biggest Day"
        icon={Flower2}
        title="Annual Onam Celebration"
        description="The one day our whole village comes home — flowers, games, music and food, from sunrise to late into the night."
      />
      <OnamTimeline />
    </>
  )
}
