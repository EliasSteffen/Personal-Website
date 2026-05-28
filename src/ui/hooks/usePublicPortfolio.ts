import { useEffect, useMemo, useState } from 'react'
import { REQUEST_TIMEOUTS_MS } from '@/config/constants'
import { createLoadPublicPortfolioUseCase, type PublicPortfolioData } from '@/application/use-cases'
import { useServices } from '@/hooks/useServices'
import { withTimeout } from '@/ui/hooks/withTimeout'

type LoadingState = 'loading' | 'ready' | 'error'

interface PublicPortfolioState {
  state: LoadingState
  data: PublicPortfolioData | null
  errorMessage: string | null
}

export function usePublicPortfolio(): PublicPortfolioState {
  const { portfolioRepository } = useServices()
  const loadPublicPortfolio = useMemo(
    () => createLoadPublicPortfolioUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const [portfolioState, setPortfolioState] = useState<PublicPortfolioState>({
    state: 'loading',
    data: null,
    errorMessage: null,
  })

  useEffect(() => {
    let mounted = true

    withTimeout(
      loadPublicPortfolio(),
      REQUEST_TIMEOUTS_MS.PORTFOLIO_LOAD,
      'Portfolio request timed out. Verify backend setup and try again.',
    )
      .then((backendData) => {
        if (!mounted) {
          return
        }
        setPortfolioState({
          state: 'ready',
          data: backendData,
          errorMessage: null,
        })
      })
      .catch((error: unknown) => {
        if (!mounted) {
          return
        }

        const message =
          error instanceof Error ? error.message : 'Unknown data loading error.'
        setPortfolioState({
          state: 'error',
          data: null,
          errorMessage: message,
        })
      })

    return () => {
      mounted = false
    }
  }, [loadPublicPortfolio])

  return portfolioState
}
