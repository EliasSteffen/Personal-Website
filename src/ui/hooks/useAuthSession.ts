import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { useServices } from '@/hooks/useServices'
import { getFirebaseClients } from '@/lib/firebase'

export function useAuthSession() {
  const { auth } = useServices()
  const [isAuthenticated, setIsAuthenticated] = useState(() => auth.isAuthenticated())

  useEffect(() => {
    let active = true

    const syncAuthenticated = (value: boolean) => {
      if (active) {
        setIsAuthenticated(value)
      }
    }

    void auth.getCurrentSession().then((session) => {
      syncAuthenticated(session !== null)
    })

    let unsubscribeFirebase: (() => void) | undefined
    if (!import.meta.env.VITEST) {
      try {
        const { auth: firebaseAuth } = getFirebaseClients()
        unsubscribeFirebase = onAuthStateChanged(firebaseAuth, (user) => {
          syncAuthenticated(user !== null)
        })
      } catch {
        // Firebase may be unavailable outside production builds.
      }
    }

    return () => {
      active = false
      unsubscribeFirebase?.()
    }
  }, [auth])

  return { isAuthenticated }
}
