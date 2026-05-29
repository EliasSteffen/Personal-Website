import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ROUTES, TELEMETRY_EVENTS } from '@/config/constants'
import { useServices } from '@/hooks/useServices'
import { useRouteTitle } from '@/ui/hooks/useRouteTitle'
import type { ITelemetry } from '@/interfaces/core'
import { AboutPage } from '@/ui/pages/portfolio/AboutPage'
import { CredentialsPage } from '@/ui/pages/portfolio/CredentialsPage'
import { ExperiencePage } from '@/ui/pages/portfolio/ExperiencePage'
import { HomePage } from '@/ui/pages/portfolio/HomePage'
import { ProjectsPage } from '@/ui/pages/portfolio/ProjectsPage'
import { NotFoundPage } from '@/ui/pages/NotFoundPage'
import { AdminSiteLayout } from '@/ui/portfolio/AdminSiteLayout'
import { PortfolioLayout } from '@/ui/portfolio/PortfolioLayout'
import { ProtectedRoute } from '@/ui/routes/ProtectedRoute'

const AdminPage = lazy(async () => import('@/ui/pages/AdminPage'))
const LoginPage = lazy(async () => import('@/ui/pages/LoginPage'))

interface TelemetryRouteObserverProps {
  telemetry: ITelemetry
}

function TelemetryRouteObserver({ telemetry }: TelemetryRouteObserverProps) {
  const location = useLocation()

  useEffect(() => {
    telemetry.track(TELEMETRY_EVENTS.PAGE_VIEW, {
      path: location.pathname,
    })
  }, [location.pathname, telemetry])

  return null
}

export function AppRouter() {
  const { telemetry } = useServices()
  useRouteTitle()

  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-[#030308] p-8 text-zinc-400">
          Loading...
        </main>
      }
    >
      <TelemetryRouteObserver telemetry={telemetry} />
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="credentials" element={<CredentialsPage />} />
        </Route>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route element={<AdminSiteLayout />}>
          <Route
            path={ROUTES.ADMIN}
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
