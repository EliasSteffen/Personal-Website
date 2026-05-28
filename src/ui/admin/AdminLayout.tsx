import { Link } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import { ROUTES } from '@/config/constants'
import { LiquidSurface } from '@/ui/components/LiquidSurface'
import {
  FOCUS_RING,
  ADMIN_PAGE_BACKGROUND,
  SECTION_CONTAINER,
} from '@/ui/theme/tokens'

interface AdminLayoutProps extends PropsWithChildren {
  heading: string
  description: string
}

export function AdminLayout({ heading, description, children }: AdminLayoutProps) {
  return (
    <div className={`py-10 ${ADMIN_PAGE_BACKGROUND}`}>
      <header className={`${SECTION_CONTAINER} mb-6`}>
        <LiquidSurface variant="elevated" className="rounded-[1.75rem] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Owner CMS
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                {heading}
              </h1>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">{description}</p>
            </div>
            <LiquidSurface variant="default" centered cornerRadius={999} className="px-1 py-1">
              <Link
                className={`inline-flex rounded-full bg-transparent px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-white/30 ${FOCUS_RING}`}
                to={ROUTES.HOME}
              >
                View public site
              </Link>
            </LiquidSurface>
          </div>
        </LiquidSurface>
      </header>
      <main className={`${SECTION_CONTAINER} space-y-6`}>{children}</main>
    </div>
  )
}
