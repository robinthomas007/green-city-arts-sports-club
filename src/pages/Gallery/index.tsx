import { Images } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Gallery } from '@/components/Gallery/Gallery'
import { useSeo } from '@/hooks/useSeo'

export default function GalleryPage() {
  useSeo({
    title: 'Gallery',
    description:
      'Photos from our Onam celebrations, sports days, arts programs and community service.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Memories"
        icon={Images}
        title="Moments we have shared"
        description="Celebrations, games, performances and the quiet work of caring for one another."
      />
      <Gallery />
    </>
  )
}
