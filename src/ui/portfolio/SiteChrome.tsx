import type { PropsWithChildren } from 'react'
import { clsx } from 'clsx'
import { APP_TITLE } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { CursorSpotlight } from '@/ui/effects/CursorSpotlight'
import { ParticleField } from '@/ui/effects/ParticleField'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'
import { AmbientBackground } from '@/ui/portfolio/AmbientBackground'
import { FloatingNavbar } from '@/ui/portfolio/FloatingNavbar'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'
import { GlassContainerProvider } from '@/ui/theme/GlassContainerContext'
import {
  BORDER_SUBTLE,
  FOCUS_RING,
  FOOTER_NAVBAR_CLEARANCE,
  NAVBAR_OFFSET,
  PAGE_SHELL,
  SECTION_CONTAINER,
  TEXT_SUBTLE,
} from '@/ui/theme/tokens'

interface SiteChromeProps extends PropsWithChildren {
  showPortfolioEffects?: boolean
}

function SiteChromeContent({
  children,
  showPortfolioEffects = false,
}: SiteChromeProps) {
  const glassContainer = useGlassContainer()
  const enhanced = useEnhancedVisuals()
  const showEffects = showPortfolioEffects && enhanced

  return (
    <div ref={glassContainer} className={`flex flex-col ${PAGE_SHELL}`}>
      <AmbientBackground />
      {showEffects ? (
        <>
          <ParticleField />
          <CursorSpotlight />
        </>
      ) : null}

      <a
        href="#main-content"
        className={`sr-only rounded-md bg-violet-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-6 focus:z-[60] focus:top-4 max-md:focus:bottom-24 md:focus:top-4 ${FOCUS_RING}`}
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className={clsx('relative z-10 flex flex-1 flex-col', NAVBAR_OFFSET)}
      >
        {children}
      </main>

      <footer
        className={clsx(
          'relative z-10 mt-auto py-8',
          BORDER_SUBTLE,
          FOOTER_NAVBAR_CLEARANCE,
        )}
      >
        <div className={SECTION_CONTAINER}>
          <GlassSurface variant="elevated" className="px-6 py-8 sm:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
              <p className={TEXT_SUBTLE}>
                © {new Date().getFullYear()} {APP_TITLE}
              </p>
              <p className={clsx('text-center sm:text-right', TEXT_SUBTLE)}>
                Crafted with intent — architecture, motion, and clarity.
              </p>
            </div>
          </GlassSurface>
        </div>
      </footer>

      <FloatingNavbar />
    </div>
  )
}

export function SiteChrome(props: SiteChromeProps) {
  return (
    <GlassContainerProvider>
      <SiteChromeContent {...props} />
    </GlassContainerProvider>
  )
}
