import { cn } from '@/utils/cn'

interface CardProps {
  className?: string
  /** Adds a lift-on-hover interaction. */
  hover?: boolean
  children: React.ReactNode
}

/** Soft, rounded surface used for most content cards. */
export function Card({ className, hover = false, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] sm:p-8',
        hover &&
          'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg hover:ring-primary-100',
        className,
      )}
    >
      {children}
    </div>
  )
}
