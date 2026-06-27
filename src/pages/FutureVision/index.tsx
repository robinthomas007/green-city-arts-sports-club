import { Sprout } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { FutureVision } from '@/components/FutureVision/FutureVision'
import { useSeo } from '@/hooks/useSeo'

export default function FutureVisionPage() {
  useSeo({
    title: 'Future Vision',
    description:
      'Our dream is to buy around 10 cents of land and build a permanent community club — with a hall, library, indoor games and sports grounds for future generations.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Our Dream Project"
        icon={Sprout}
        title="Building a home for the next generation"
        description="A permanent community space on about 10 cents of land — to gather, play, read and grow together."
      />
      <FutureVision />
    </>
  )
}
