import { Sunrise, Sunset, Moon } from 'lucide-react'
import type { OnamPhase } from '@/types'

export const onamPhases: OnamPhase[] = [
  {
    id: 'morning',
    time: 'Morning',
    title: 'Pookalam & Games',
    icon: Sunrise,
    description:
      'The day begins with the whole village gathering to lay a beautiful pookalam, followed by cheerful sports and family games.',
    highlights: ['Pookalam (flower carpet)', 'Sports competitions', 'Family games'],
    image: '/images/onam-balloons.jpg',
  },
  {
    id: 'evening',
    time: 'Evening',
    title: 'Cultural Programs',
    icon: Sunset,
    description:
      'As the sun sets, the stage comes alive with traditional dance, arts performances and joyful cultural acts by club members.',
    highlights: ['Cultural programs', 'Arts performances', 'Traditional dance'],
    image: '/images/arts-dance.jpg',
  },
  {
    id: 'night',
    time: 'Night',
    title: 'Ganamela & Music',
    icon: Moon,
    description:
      'The celebration peaks under the stars with a lively Ganamela and music programs that keep the whole village singing.',
    highlights: ['Ganamela', 'Music programs', 'Community singing'],
    image: '/images/arts-music.jpg',
  },
]
