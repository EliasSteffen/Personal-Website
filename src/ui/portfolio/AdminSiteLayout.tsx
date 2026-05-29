import { Outlet } from 'react-router-dom'
import { SiteChrome } from '@/ui/portfolio/SiteChrome'

export function AdminSiteLayout() {
  return (
    <SiteChrome>
      <Outlet />
    </SiteChrome>
  )
}
