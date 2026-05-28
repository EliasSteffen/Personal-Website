import { Outlet, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'
import { APP_TITLE } from '@/config/constants'
import { CursorSpotlight } from '@/ui/effects/CursorSpotlight'
import { ParticleField } from '@/ui/effects/ParticleField'
import { AmbientBackground } from '@/ui/portfolio/AmbientBackground'
import { FloatingNavbar } from '@/ui/portfolio/FloatingNavbar'
import { PageTransition } from '@/ui/portfolio/PageTransition'
import {
  BORDER_SUBTLE,
  FOCUS_RING,
  NAVBAR_OFFSET,
  OUTLINE_CARD,
  PAGE_SHELL,
  SECTION_CONTAINER,
  TEXT_SUBTLE,
} from '@/ui/theme/tokens'

export function PortfolioShell() {
  const location = useLocation()

  return (
    <div className={`flex flex-col ${PAGE_SHELL}`}>
      <AmbientBackground />
      <ParticleField />
      <CursorSpotlight />

      <a
        href="#main-content"
        className={`sr-only rounded-md bg-violet-600 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-[60] ${FOCUS_RING}`}
      >
        Skip to content
      </a>

      <FloatingNavbar />

      <main
        id="main-content"
        className={clsx('relative z-10 flex flex-1 flex-col', NAVBAR_OFFSET)}
      >
        <PageTransition key={location.pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <footer className={clsx('relative z-10 mt-auto py-8', BORDER_SUBTLE)}>
        <div className={SECTION_CONTAINER}>
          <div className={clsx(OUTLINE_CARD, 'px-6 py-8 sm:px-8')}>
            <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
              <p className={TEXT_SUBTLE}>
                © {new Date().getFullYear()} {APP_TITLE}
              </p>
              <p className={clsx('text-center sm:text-right', TEXT_SUBTLE)}>
                Crafted with intent — architecture, motion, and clarity.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
