import { useCallback, useEffect, useMemo, useState } from 'react'
import { REQUEST_TIMEOUTS_MS } from '@/config/constants'
import { createLoadPublicPortfolioUseCase, type PublicPortfolioData } from '@/application/use-cases'
import { useServices } from '@/hooks/useServices'
import { formatPortfolioLoadError } from '@/ui/portfolio/formatPortfolioLoadError'
import { withRetry } from '@/ui/hooks/withRetry'
import { withTimeout } from '@/ui/hooks/withTimeout'

type LoadingState = 'loading' | 'ready' | 'error'

const PORTFOLIO_LOAD_TIMEOUT_MESSAGE = 'Portfolio request timed out.'

interface PublicPortfolioState {
  state: LoadingState
  data: PublicPortfolioData | null
  errorMessage: string | null
  retry: () => void
}

export function usePublicPortfolio(): PublicPortfolioState {
  const { portfolioRepository } = useServices()
  const loadPublicPortfolio = useMemo(
    () => createLoadPublicPortfolioUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const [reloadAttempt, setReloadAttempt] = useState(0)
  const [portfolioState, setPortfolioState] = useState<
    Pick<PublicPortfolioState, 'state' | 'data' | 'errorMessage'>
  >({
    state: 'loading',
    data: null,
    errorMessage: null,
  })

  const retry = useCallback(() => {
    setPortfolioState({
      state: 'loading',
      data: null,
      errorMessage: null,
    })
    setReloadAttempt((current) => current + 1)
  }, [])

  useEffect(() => {
    let mounted = true

    withRetry(
      () =>
        withTimeout(
          loadPublicPortfolio(),
          REQUEST_TIMEOUTS_MS.PORTFOLIO_LOAD,
          PORTFOLIO_LOAD_TIMEOUT_MESSAGE,
        ),
      { maxAttempts: 3, delayMs: 1000 },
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

        if (import.meta.env.DEV) {
          console.error('Portfolio load failed:', error)
        }

        setPortfolioState({
          state: 'error',
          data: null,
          errorMessage: formatPortfolioLoadError(error),
        })
      })

    return () => {
      mounted = false
    }
  }, [loadPublicPortfolio, reloadAttempt])

  return {
    ...portfolioState,
    retry,
  }
}
