import { cn } from '@/utils/cn'

interface SectionProps {
  id?: string
  className?: string
  /** Background tone. */
  tone?: 'cream' | 'white' | 'gray' | 'green'
  children: React.ReactNode
}

const tones = {
  cream: 'bg-cream',
  white: 'bg-white',
  gray: 'bg-soft-gray',
  green: 'bg-primary-50',
}

/** A full-width page section with a constrained inner container and vertical rhythm. */
export function Section({ id, className, tone = 'cream', children }: SectionProps) {
  return (
    <section id={id} className={cn('section-py', tones[tone], className)}>
      <div className="container-px">{children}</div>
    </section>
  )
}
