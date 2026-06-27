import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

/** Wraps page content in a gentle fade/slide on route change. */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.main
      id="main"
      className={cn('flex-1', className)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
