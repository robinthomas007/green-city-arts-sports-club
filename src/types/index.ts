import type { LucideIcon } from 'lucide-react'

/** A single top-level navigation entry. */
export interface NavLink {
  label: string
  path: string
}

/** Generic feature / value card used across About and Activities. */
export interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
}

/** A grouped activity category (Sports, Arts & Culture, Social Service). */
export interface ActivityCategory {
  id: string
  icon: LucideIcon
  title: string
  description: string
  items: string[]
  accent: 'green' | 'gold'
}

/** A phase in the Onam celebration day-timeline. */
export interface OnamPhase {
  id: string
  time: string
  title: string
  icon: LucideIcon
  description: string
  highlights: string[]
  image: string
}

/** A card describing part of the future "dream project". */
export interface VisionCard {
  icon: LucideIcon
  title: string
  features: string[]
}

/** Gallery image categories. */
export type GalleryCategory =
  | 'All'
  | 'Onam Celebration'
  | 'Sports'
  | 'Arts Programs'
  | 'Social Service'

/** A single gallery image. */
export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: Exclude<GalleryCategory, 'All'>
  /** Tailwind aspect-ratio class to vary masonry tile heights. */
  ratio: string
}

/** A contact method shown on the Contact page. */
export interface ContactMethod {
  icon: LucideIcon
  label: string
  value: string
  href: string
}
