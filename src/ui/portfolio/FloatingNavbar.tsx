import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'
import { APP_TITLE, PORTFOLIO_NAV_ITEMS } from '@/config/constants'
import { ThemeToggle } from '@/ui/components/ThemeToggle'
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

export function FloatingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-5">
      <div className={clsx(SECTION_CONTAINER, 'pointer-events-auto')}>
        <div className="nav-glass-bar overflow-hidden rounded-3xl md:rounded-full">
          <div className="grid min-h-[3.5rem] grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2 sm:min-h-[3.75rem] sm:gap-4 sm:px-5 sm:py-2.5">
            <NavLink
              to="/"
              className={clsx(
                'font-display shrink-0 text-base font-bold tracking-tight sm:text-lg',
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
              {PORTFOLIO_NAV_ITEMS.map((item) => (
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

          {mobileOpen ? (
            <nav
              id="mobile-nav"
              aria-label="Portfolio pages mobile"
              className={clsx('border-t md:hidden', BORDER_SUBTLE)}
            >
              <ul className="flex flex-col gap-1 px-3 py-3">
                {PORTFOLIO_NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        clsx(
                          'block rounded-2xl px-4 py-3 text-sm font-medium transition',
                          isActive
                            ? 'bg-[var(--nav-pill-bg)] text-[var(--fg-heading)]'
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
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  )
}
