import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { APP_TITLE, ROUTE_TITLES } from '@/config/constants'

export function useRouteTitle(): void {
  const location = useLocation()

  useEffect(() => {
    const mappedTitle =
      ROUTE_TITLES[location.pathname as keyof typeof ROUTE_TITLES]
    if (!mappedTitle) {
      return
    }
    document.title = `${mappedTitle} | ${APP_TITLE}`
  }, [location.pathname])
}
