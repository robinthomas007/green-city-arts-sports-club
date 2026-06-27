import { Building2, BookOpen, Dices, Dumbbell, Trees } from 'lucide-react'
import type { VisionCard } from '@/types'

export const visionCards: VisionCard[] = [
  {
    icon: Building2,
    title: 'Community Club Building',
    features: ['Gathering hall', 'Recreation space'],
  },
  {
    icon: BookOpen,
    title: 'Reading Area',
    features: ['Library', 'Reading room', 'Study area'],
  },
  {
    icon: Dices,
    title: 'Indoor Games',
    features: ['Chess', 'Carrom', 'Table games'],
  },
  {
    icon: Dumbbell,
    title: 'Sports Area',
    features: ['Cricket practice', 'Volleyball court', "Children's play area"],
  },
  {
    icon: Trees,
    title: 'Evening Relaxation Area',
    features: ['Garden', 'Seating area', 'Community gathering space'],
  },
]
