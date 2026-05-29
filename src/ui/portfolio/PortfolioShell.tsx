import { Outlet, useLocation } from 'react-router-dom'
import { SiteChrome } from '@/ui/portfolio/SiteChrome'
import { PageTransition } from '@/ui/portfolio/PageTransition'

export function PortfolioShell() {
  const location = useLocation()

  return (
    <SiteChrome showPortfolioEffects>
      <PageTransition key={location.pathname}>
        <Outlet />
      </PageTransition>
    </SiteChrome>
  )
}
