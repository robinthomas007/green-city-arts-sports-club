import { Users, Target, Eye, HeartHandshake } from 'lucide-react'
import type { FeatureItem } from '@/types'

export const aboutCards: FeatureItem[] = [
  {
    icon: Users,
    title: 'Who We Are',
    description:
      'A friendly circle of around 20 villagers from Kannannumon, Perunad — neighbours, friends and families who grew up together and love our little corner of Kerala.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To keep our village culture alive through Onam, arts and sports, while standing beside anyone in our community who needs a helping hand.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To build a permanent community space where every generation can gather, play, read and celebrate together for years to come.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Values',
    description:
      'Friendship, togetherness, respect for tradition, and selfless service. We believe small acts of kindness make a village strong.',
  },
]

export const aboutStats = [
  { value: '20+', label: 'Active Members' },
  { value: '10+', label: 'Years of Friendship' },
  { value: '100%', label: 'Community Driven' },
]
