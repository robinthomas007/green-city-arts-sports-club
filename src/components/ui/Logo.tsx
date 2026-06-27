import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  /** Pixel size of the square mark. */
  size?: number
  title?: string
}

/** Official club logo — the green "GC" monogram with a coconut palm. */
export function Logo({
  className,
  size = 44,
  title = 'Green City Arts & Sports Club logo',
}: LogoProps) {
  return (
    <img
      src="/images/logo.jpg"
      alt={title}
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      className={cn('shrink-0 rounded-xl bg-white object-contain', className)}
      style={{ width: size, height: size }}
    />
  )
}
