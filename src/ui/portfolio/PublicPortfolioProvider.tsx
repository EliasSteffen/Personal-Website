import { createContext, useContext, type ReactNode } from 'react'
import type { PublicPortfolioData } from '@/application/use-cases'
import { usePublicPortfolio } from '@/ui/hooks/usePublicPortfolio'

type LoadingState = 'loading' | 'ready' | 'error'

interface PublicPortfolioContextValue {
  state: LoadingState
  data: PublicPortfolioData | null
  errorMessage: string | null
  retry: () => void
}

const PublicPortfolioContext = createContext<PublicPortfolioContextValue | null>(
  null,
)

export function PublicPortfolioProvider({ children }: { children: ReactNode }) {
  const portfolio = usePublicPortfolio()

  return (
    <PublicPortfolioContext.Provider value={portfolio}>
      {children}
    </PublicPortfolioContext.Provider>
  )
}

export function usePortfolioContext(): PublicPortfolioContextValue {
  const context = useContext(PublicPortfolioContext)
  if (!context) {
    throw new Error('usePortfolioContext must be used within PublicPortfolioProvider')
  }
  return context
}

export function useResolvedPortfolio() {
  const { state, data, errorMessage } = usePortfolioContext()
  const resolvedData = data ?? {
    profile: null,
    projects: [],
    experiences: [],
    certificates: [],
    skills: [],
  }
  const isLoading = state === 'loading'

  return {
    state,
    data,
    resolvedData,
    isLoading,
    errorMessage,
  }
}
