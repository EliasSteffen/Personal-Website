import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ROUTES, TELEMETRY_EVENTS } from '@/config/constants'
import { useServices } from '@/hooks/useServices'
import { useRouteTitle } from '@/ui/hooks/useRouteTitle'
import type { ITelemetry } from '@/interfaces/core'
import { NotFoundPage } from '@/ui/pages/NotFoundPage'
import { AdminSiteLayout } from '@/ui/portfolio/AdminSiteLayout'
import { PortfolioLayout } from '@/ui/portfolio/PortfolioLayout'
import { ProtectedRoute } from '@/ui/routes/ProtectedRoute'

const HomePage = lazy(async () => {
  const module = await import('@/ui/pages/portfolio/HomePage')
  return { default: module.HomePage }
})
const AboutPage = lazy(async () => {
  const module = await import('@/ui/pages/portfolio/AboutPage')
  return { default: module.AboutPage }
})
const ExperiencePage = lazy(async () => {
  const module = await import('@/ui/pages/portfolio/ExperiencePage')
  return { default: module.ExperiencePage }
})
const ProjectsPage = lazy(async () => {
  const module = await import('@/ui/pages/portfolio/ProjectsPage')
  return { default: module.ProjectsPage }
})
const CredentialsPage = lazy(async () => {
  const module = await import('@/ui/pages/portfolio/CredentialsPage')
  return { default: module.CredentialsPage }
})
const AdminPage = lazy(async () => import('@/ui/pages/AdminPage'))
const LoginPage = lazy(async () => import('@/ui/pages/LoginPage'))

function PortfolioRouteFallback() {
  return (
    <main className="flex min-h-[40dvh] items-center justify-center p-8 text-[var(--fg-muted)]">
      Loading…
    </main>
  )
}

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
        <main className="flex min-h-dvh items-center justify-center bg-[var(--page-bg)] p-8 text-[var(--fg-muted)]">
          Loading…
        </main>
      }
    >
      <TelemetryRouteObserver telemetry={telemetry} />
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<PortfolioRouteFallback />}>
                <HomePage />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<PortfolioRouteFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="experience"
            element={
              <Suspense fallback={<PortfolioRouteFallback />}>
                <ExperiencePage />
              </Suspense>
            }
          />
          <Route
            path="projects"
            element={
              <Suspense fallback={<PortfolioRouteFallback />}>
                <ProjectsPage />
              </Suspense>
            }
          />
          <Route
            path="credentials"
            element={
              <Suspense fallback={<PortfolioRouteFallback />}>
                <CredentialsPage />
              </Suspense>
            }
          />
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
