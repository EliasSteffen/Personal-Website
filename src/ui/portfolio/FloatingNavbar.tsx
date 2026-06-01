import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'
import { APP_TITLE, PORTFOLIO_NAV_ITEMS, ROUTES } from '@/config/constants'
import { useServices } from '@/hooks/useServices'
import { AdaptiveLiquidSurface } from '@/ui/components/AdaptiveLiquidSurface'
import { ThemeToggle } from '@/ui/components/ThemeToggle'
import { useAuthSession } from '@/ui/hooks/useAuthSession'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'
import { useMediaQuery } from '@/ui/hooks/useMediaQuery'
import {
  BORDER_SUBTLE,
  FOCUS_RING,
  NAV_LINK,
  NAV_LINK_ACTIVE,
  NAV_PILL_ACTIVE,
  SECTION_CONTAINER,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

const MOBILE_LINK_CLASS =
  'block rounded-full px-4 py-3 text-sm font-medium transition'

export function FloatingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const glassContainer = useGlassContainer()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { isAuthenticated } = useAuthSession()
  const { auth } = useServices()

  const navItems = useMemo(() => {
    const items: Array<{ to: string; label: string }> = [...PORTFOLIO_NAV_ITEMS]
    if (isAuthenticated) {
      items.push({ to: ROUTES.ADMIN, label: 'Admin' })
    }
    return items
  }, [isAuthenticated])

  const barCornerRadius = isDesktop ? 999 : 14

  return (
    <header
      className={clsx(
        'pointer-events-none fixed inset-x-0 z-50 flex justify-center',
        'bottom-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]',
        'md:bottom-auto md:top-0 md:px-5 md:pb-0 md:pt-3',
      )}
    >
      <div className={clsx(SECTION_CONTAINER, 'pointer-events-auto flex flex-col')}>
        {mobileOpen ? (
          <AdaptiveLiquidSurface
            key="nav-mobile-menu"
            variant="elevated"
            overLight={false}
            cornerRadius={14}
            translucent
            mouseContainer={glassContainer}
            wrapperClassName="liquid-glass-root--nav-3d mb-2 w-full overflow-hidden rounded-xl md:hidden"
            className="w-full"
            padding="0"
          >
            <nav id="mobile-nav" aria-label="Portfolio pages mobile">
              <ul className="flex flex-col gap-1 px-3 py-3">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        clsx(
                          MOBILE_LINK_CLASS,
                          isActive
                            ? clsx('nav-mobile-glass-active', 'text-[var(--fg-heading)]')
                            : clsx(
                                TEXT_MUTED,
                                'hover:bg-[var(--glass-fill-hover)] hover:text-[var(--fg-heading)]',
                              ),
                          FOCUS_RING,
                        )
                      }
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                {isAuthenticated ? (
                  <li className="border-t border-[var(--border-subtle)]/40 pt-2">
                    <button
                      type="button"
                      className={clsx(
                        MOBILE_LINK_CLASS,
                        'w-full text-left',
                        TEXT_MUTED,
                        'hover:bg-[var(--glass-fill-hover)] hover:text-[var(--fg-heading)]',
                        FOCUS_RING,
                      )}
                      onClick={() => {
                        setMobileOpen(false)
                        void auth.signOut()
                      }}
                    >
                      Sign out
                    </button>
                  </li>
                ) : null}
              </ul>
            </nav>
          </AdaptiveLiquidSurface>
        ) : null}

        <AdaptiveLiquidSurface
          key="nav-toolbar"
          variant="elevated"
          overLight={false}
          cornerRadius={barCornerRadius}
          translucent
          mouseContainer={glassContainer}
          wrapperClassName="liquid-glass-root--nav-3d w-full overflow-hidden rounded-xl md:rounded-full"
          className="w-full"
          padding="0"
        >
          <div className="grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2 md:min-h-11 md:gap-3 md:px-4 md:py-1.5">
            <NavLink
              to="/"
              className={clsx(
                'font-display shrink-0 text-base font-bold tracking-tight md:text-[0.95rem]',
                TEXT_HEADING,
                FOCUS_RING,
              )}
              onClick={() => setMobileOpen(false)}
            >
              {APP_TITLE}
            </NavLink>

            <nav
              aria-label="Portfolio pages"
              className="hidden items-center justify-center gap-0.5 md:flex"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    clsx('relative', NAV_LINK, isActive && NAV_LINK_ACTIVE, FOCUS_RING)
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && !prefersReducedMotion ? (
                        <motion.span
                          layoutId="nav-pill"
                          className={NAV_PILL_ACTIVE}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      ) : isActive ? (
                        <span className={NAV_PILL_ACTIVE} />
                      ) : null}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-1.5 sm:gap-2">
              <ThemeToggle />
              <button
                type="button"
                className={clsx(
                  'rounded-full border p-2.5 md:hidden',
                  BORDER_SUBTLE,
                  'bg-transparent',
                  TEXT_MUTED,
                  'hover:bg-[var(--glass-fill-hover)] hover:text-[var(--fg-heading)]',
                  FOCUS_RING,
                )}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                onClick={() => setMobileOpen((open) => !open)}
              >
                <span className="sr-only">Toggle navigation</span>
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </AdaptiveLiquidSurface>
      </div>
    </header>
  )
}
