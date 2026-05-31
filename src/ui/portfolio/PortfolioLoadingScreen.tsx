import { LoaderCircle } from 'lucide-react'
import { APP_TITLE } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { ThemeToggle } from '@/ui/components/ThemeToggle'
import { AmbientBackground } from '@/ui/portfolio/AmbientBackground'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'
import { GlassContainerProvider } from '@/ui/theme/GlassContainerContext'
import {
  LABEL_CAPS,
  PAGE_SHELL,
  SECTION_CONTAINER,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

function PortfolioLoadingScreenContent() {
  const glassContainer = useGlassContainer()

  return (
    <main ref={glassContainer} className={`flex flex-col ${PAGE_SHELL}`}>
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
          <div
            className="mt-6 flex items-start gap-4"
            role="status"
            aria-live="polite"
            aria-busy="true"
          >
            <LoaderCircle
              className="mt-1 size-6 shrink-0 animate-spin text-violet-500"
              aria-hidden
            />
            <div>
              <h1
                className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${TEXT_HEADING}`}
              >
                Loading portfolio…
              </h1>
              <p className={`mt-3 text-base ${TEXT_BODY}`}>
                Fetching projects and profile.
              </p>
              <p className={`mt-2 text-sm ${TEXT_MUTED}`}>
                This may take a moment on slower connections.
              </p>
            </div>
          </div>
        </GlassSurface>
      </div>
    </main>
  )
}

export function PortfolioLoadingScreen() {
  return (
    <GlassContainerProvider>
      <PortfolioLoadingScreenContent />
    </GlassContainerProvider>
  )
}
