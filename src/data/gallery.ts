import type { GalleryCategory, GalleryImage } from '@/types'

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Onam Celebration',
  'Sports',
  'Arts Programs',
  'Social Service',
]

/**
 * Gallery photos live in `public/images/`. To use the club's own photos,
 * replace these files (keeping the names) or update the `src` paths below.
 */
export const galleryImages: GalleryImage[] = [
  // Onam Celebration
  { id: 'onam-1', category: 'Onam Celebration', alt: 'Colourful balloons and decorations on Onam morning', src: '/images/onam-balloons.jpg', ratio: 'aspect-[4/5]' },
  { id: 'onam-2', category: 'Onam Celebration', alt: 'The whole village gathered on the Onam festival grounds', src: '/images/onam-festival.jpg', ratio: 'aspect-[4/3]' },
  { id: 'onam-3', category: 'Onam Celebration', alt: 'Traditional Kerala gold jewellery worn for Onam', src: '/images/onam-jewellery.jpg', ratio: 'aspect-square' },
  { id: 'onam-4', category: 'Onam Celebration', alt: 'Onam night celebrations lit up with confetti', src: '/images/onam-night.jpg', ratio: 'aspect-[3/4]' },

  // Sports
  { id: 'sport-1', category: 'Sports', alt: 'Cricket ball resting on the village ground', src: '/images/sports-cricket-ball.jpg', ratio: 'aspect-[4/3]' },
  { id: 'sport-2', category: 'Sports', alt: 'A powerful shot during the Onam cricket match', src: '/images/sports-cricket-match.jpg', ratio: 'aspect-[3/4]' },
  { id: 'sport-3', category: 'Sports', alt: 'Football on the field at golden hour', src: '/images/sports-football.jpg', ratio: 'aspect-[4/5]' },
  { id: 'sport-4', category: 'Sports', alt: 'Runners competing on village sports day', src: '/images/sports-running.jpg', ratio: 'aspect-square' },

  // Arts Programs
  { id: 'art-1', category: 'Arts Programs', alt: 'Vintage microphone glowing on the Ganamela night', src: '/images/arts-ganamela.jpg', ratio: 'aspect-square' },
  { id: 'art-2', category: 'Arts Programs', alt: 'Graceful classical dance performance', src: '/images/arts-dance.jpg', ratio: 'aspect-[3/4]' },
  { id: 'art-3', category: 'Arts Programs', alt: 'Live band performing on the cultural stage', src: '/images/arts-stage.jpg', ratio: 'aspect-[4/3]' },
  { id: 'art-4', category: 'Arts Programs', alt: 'A cheering crowd at the music programme', src: '/images/arts-music.jpg', ratio: 'aspect-[4/5]' },

  // Social Service
  { id: 'service-1', category: 'Social Service', alt: 'Volunteers sorting boxes for a relief drive', src: '/images/service-relief.jpg', ratio: 'aspect-[4/3]' },
  { id: 'service-2', category: 'Social Service', alt: 'Smiling village children during a club visit', src: '/images/service-children.jpg', ratio: 'aspect-[3/4]' },
  { id: 'service-3', category: 'Social Service', alt: 'Planting a sapling on a community green drive', src: '/images/service-planting.jpg', ratio: 'aspect-[4/5]' },
  { id: 'service-4', category: 'Social Service', alt: 'Neighbours coming together for an evening get-together', src: '/images/service-gathering.jpg', ratio: 'aspect-square' },
]
