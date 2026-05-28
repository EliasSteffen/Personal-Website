import { Link } from 'react-router-dom'
import { ROUTES } from '@/config/constants'

interface PagePlaceholderProps {
  title: string
  description: string
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-6 px-6 py-16 sm:px-10">
      <header className="space-y-3">
        <p className="inline-flex rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600">
          Phase 1 Foundation
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base text-slate-700">{description}</p>
      </header>

      <nav aria-label="Primary routes" className="mt-4 flex flex-wrap gap-3">
        <Link
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          to={ROUTES.HOME}
        >
          Portfolio
        </Link>
        <Link
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          to={ROUTES.LOGIN}
        >
          Login
        </Link>
        <Link
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          to={ROUTES.ADMIN}
        >
          Admin
        </Link>
      </nav>
    </main>
  )
}
