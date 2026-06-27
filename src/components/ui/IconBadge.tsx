import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

interface IconBadgeProps {
  icon: LucideIcon
  accent?: 'green' | 'gold'
  className?: string
}

/** Rounded icon chip used at the top of feature cards. */
export function IconBadge({ icon: Icon, accent = 'green', className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-14 w-14 items-center justify-center rounded-2xl',
        accent === 'green' ? 'bg-primary-50 text-primary-600' : 'bg-gold/10 text-gold-dark',
        className,
      )}
    >
      <Icon className="h-7 w-7" aria-hidden />
    </span>
  )
}
