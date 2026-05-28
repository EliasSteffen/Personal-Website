import { Navigate } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import { ROUTES } from '@/config/constants'
import { useServices } from '@/hooks/useServices'

type ProtectedRouteProps = PropsWithChildren

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { auth } = useServices()

  if (!auth.isAuthenticated()) {
    return <Navigate replace to={ROUTES.LOGIN} />
  }

  return <>{children}</>
}
