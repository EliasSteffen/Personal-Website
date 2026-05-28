import { Link } from 'react-router-dom'
import { APP_TITLE, ROUTES } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { ThemeToggle } from '@/ui/components/ThemeToggle'
import { AmbientBackground } from '@/ui/portfolio/AmbientBackground'
import {
  BUTTON_GHOST,
  FOCUS_RING,
  LABEL_CAPS,
  PAGE_SHELL,
  SECTION_CONTAINER,
  TEXT_BODY,
  TEXT_HEADING,
} from '@/ui/theme/tokens'

interface PageStatusCardProps {
  title: string
  description: string
  actionLabel?: string
  actionTo?: string
}

export function PageStatusCard({
  title,
  description,
  actionLabel,
  actionTo = ROUTES.HOME,
}: PageStatusCardProps) {
  return (
    <main className={`flex flex-col ${PAGE_SHELL}`}>
      <AmbientBackground />
      <div className="absolute right-6 top-6 z-20">
        <ThemeToggle />
      </div>
      <div className={`${SECTION_CONTAINER} relative z-10 flex flex-1 items-center py-16`}>
        <GlassSurface
          variant="elevated"
          wrapperClassName="mx-auto w-full max-w-2xl"
          className="rounded-2xl p-8 sm:p-10"
        >
          <p className={LABEL_CAPS}>{APP_TITLE}</p>
          <h1 className={`font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${TEXT_HEADING}`}>
            {title}
          </h1>
          <p className={`mt-3 text-base ${TEXT_BODY}`}>{description}</p>
          {actionLabel ? (
            <Link to={actionTo} className={`${BUTTON_GHOST} mt-6 inline-flex ${FOCUS_RING}`}>
              {actionLabel}
            </Link>
          ) : null}
        </GlassSurface>
      </div>
    </main>
  )
}
