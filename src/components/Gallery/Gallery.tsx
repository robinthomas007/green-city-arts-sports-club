import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import type { GalleryCategory } from '@/types'
import { galleryCategories, galleryImages } from '@/data/gallery'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Lightbox } from './Lightbox'
import { fadeIn } from '@/utils/motion'
import { cn } from '@/utils/cn'

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const images = useMemo(
    () =>
      filter === 'All'
        ? galleryImages
        : galleryImages.filter((img) => img.category === filter),
    [filter],
  )

  return (
    <Section id="gallery" tone="cream">
      <SectionHeading
        eyebrow="Memories"
        title="Our Gallery"
        description="Moments from our celebrations, games, performances and the quiet work of caring for one another."
      />

      {/* Filters */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-all',
              filter === cat
                ? 'bg-primary text-white shadow-soft'
                : 'bg-white text-gray-600 ring-1 ring-black/5 hover:bg-primary-50 hover:text-primary-700',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <motion.div key={filter} variants={fadeIn} initial="hidden" animate="show" className="masonry mt-10">
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group relative block w-full overflow-hidden rounded-2xl shadow-card ring-1 ring-black/5 focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`Open image: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className={cn('w-full object-cover transition-transform duration-500 group-hover:scale-105', img.ratio)}
            />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex w-full items-center justify-between p-4 text-left">
                <span className="text-sm font-medium text-white">{img.category}</span>
                <ZoomIn className="h-5 w-5 text-white" />
              </span>
            </span>
          </button>
        ))}
      </motion.div>

      <Lightbox
        images={images}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </Section>
  )
}
