import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/Navbar/Navbar'
import { Footer } from '@/components/Footer/Footer'
import { PageTransition } from '@/components/ui/PageTransition'
import { useScrollToTop } from '@/hooks/useScrollToTop'

/** Loading fallback shown while a lazy page chunk is fetched. */
function PageLoader() {
  return (
    <div className="flex flex-1 items-center justify-center py-32" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

/** App shell: skip link, sticky navbar, animated page outlet and footer. */
export function Layout() {
  useScrollToTop()
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </Suspense>
      <Footer />
    </div>
  )
}
