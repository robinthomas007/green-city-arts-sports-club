import { Hero } from '@/components/Hero/Hero'
import { About } from '@/components/About/About'
import { Activities } from '@/components/Activities/Activities'
import { OnamTimeline } from '@/components/Onam/OnamTimeline'
import { FutureVision } from '@/components/FutureVision/FutureVision'
import { Gallery } from '@/components/Gallery/Gallery'
import { Contact } from '@/components/Contact/Contact'
import { useSeo } from '@/hooks/useSeo'
import { club } from '@/data/club'

export default function Home() {
  useSeo({
    title: club.name,
    description: club.about,
  })

  return (
    <>
      <Hero />
      <About />
      <Activities />
      <OnamTimeline />
      <FutureVision />
      <Gallery />
      <Contact />
    </>
  )
}
