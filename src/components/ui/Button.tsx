import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold'
type Size = 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  className?: string
  children: React.ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-white shadow-soft hover:bg-primary-700 hover:shadow-soft-lg',
  secondary:
    'bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50 hover:ring-primary-300',
  gold: 'bg-gold text-white shadow-soft hover:bg-gold-dark',
  ghost: 'bg-transparent text-gray-700 hover:bg-soft-gray',
}

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold font-display transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none'

function Content({ icon: Icon, iconPosition = 'left', children }: Pick<BaseProps, 'icon' | 'iconPosition' | 'children'>) {
  return (
    <>
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" aria-hidden />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" aria-hidden />}
    </>
  )
}

/** Internal-route button (react-router Link). */
export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition,
  className,
  children,
}: BaseProps & { to: string }) {
  return (
    <Link to={to} className={cn(base, variants[variant], sizes[size], className)}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </Link>
  )
}

/** External-link button (opens in a new tab). */
export function ButtonAnchor({
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition,
  className,
  children,
  ...rest
}: BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </a>
  )
}

/** Plain button element. */
export const Button = forwardRef<HTMLButtonElement, BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = 'primary', size = 'md', icon, iconPosition, className, children, ...rest }, ref) => (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Content icon={icon} iconPosition={iconPosition}>
        {children}
      </Content>
    </button>
  ),
)
Button.displayName = 'Button'
