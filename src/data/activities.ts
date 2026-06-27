import { Trophy, Palette, HeartHandshake } from 'lucide-react'
import type { ActivityCategory } from '@/types'

export const activities: ActivityCategory[] = [
  {
    id: 'sports',
    icon: Trophy,
    title: 'Sports',
    description:
      'Friendly competitions that bring the whole village together — for children, families and elders alike.',
    accent: 'green',
    items: [
      'Onam sports',
      "Children's games",
      'Family competitions',
      'Village sports',
    ],
  },
  {
    id: 'arts',
    icon: Palette,
    title: 'Arts & Culture',
    description:
      'Celebrating Kerala’s rich traditions through performance, music and joyful cultural evenings.',
    accent: 'gold',
    items: ['Dance', 'Music', 'Cultural programs', 'Ganamela'],
  },
  {
    id: 'service',
    icon: HeartHandshake,
    title: 'Social Service',
    description:
      'Quietly standing beside our neighbours — because a community is only as strong as the care it shares.',
    accent: 'green',
    items: [
      'Helping sick people',
      'Community support',
      'Emergency assistance',
      'Charity activities',
    ],
  },
]
