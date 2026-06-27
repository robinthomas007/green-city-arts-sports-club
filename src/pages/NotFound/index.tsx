import { Home, MapPinOff } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { useSeo } from '@/hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page not found' })

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-cream">
      <div className="container-px text-center">
        <Logo size={64} className="mx-auto" />
        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700">
          <MapPinOff className="h-4 w-4" />
          404 — Page not found
        </p>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Looks like you have wandered off the path
        </h1>
        <p className="mx-auto mt-4 max-w-md text-gray-600">
          The page you are looking for doesn’t exist. Let’s walk you back home.
        </p>
        <div className="mt-8">
          <ButtonLink to="/" size="lg" icon={Home}>
            Back to Home
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
