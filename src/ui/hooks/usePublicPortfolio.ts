import { useCallback, useEffect, useMemo, useState } from 'react'
import { REQUEST_TIMEOUTS_MS } from '@/config/constants'
import {
  createLoadPublicPortfolioCollectionsUseCase,
  createLoadPublicPortfolioProfileUseCase,
  EMPTY_PORTFOLIO_COLLECTIONS,
  type PublicPortfolioData,
} from '@/application/use-cases'
import { useServices } from '@/hooks/useServices'
import { formatPortfolioLoadError } from '@/ui/portfolio/formatPortfolioLoadError'
import { withRetry } from '@/ui/hooks/withRetry'
import { withTimeout } from '@/ui/hooks/withTimeout'

type LoadingState = 'loading' | 'ready' | 'error'

const PORTFOLIO_LOAD_TIMEOUT_MESSAGE = 'Portfolio request timed out.'

const PORTFOLIO_RETRY = { maxAttempts: 2, delayMs: 400 } as const

interface PublicPortfolioState {
  state: LoadingState
  data: PublicPortfolioData | null
  errorMessage: string | null
  retry: () => void
}

export function usePublicPortfolio(): PublicPortfolioState {
  const { portfolioRepository } = useServices()
  const loadProfile = useMemo(
    () => createLoadPublicPortfolioProfileUseCase(portfolioRepository),
    [portfolioRepository],
  )
  const loadCollections = useMemo(
    () => createLoadPublicPortfolioCollectionsUseCase(portfolioRepository),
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

    async function loadPortfolio() {
      try {
        const profile = await withRetry(
          () =>
            withTimeout(
              loadProfile(),
              REQUEST_TIMEOUTS_MS.PORTFOLIO_LOAD,
              PORTFOLIO_LOAD_TIMEOUT_MESSAGE,
            ),
          PORTFOLIO_RETRY,
        )

        if (!mounted) {
          return
        }

        setPortfolioState({
          state: 'ready',
          data: {
            profile,
            ...EMPTY_PORTFOLIO_COLLECTIONS,
          },
          errorMessage: null,
        })

        try {
          const collections = await withRetry(
            () =>
              withTimeout(
                loadCollections(),
                REQUEST_TIMEOUTS_MS.PORTFOLIO_LOAD,
                PORTFOLIO_LOAD_TIMEOUT_MESSAGE,
              ),
            PORTFOLIO_RETRY,
          )

          if (!mounted) {
            return
          }

          setPortfolioState({
            state: 'ready',
            data: {
              profile,
              ...collections,
            },
            errorMessage: null,
          })
        } catch (collectionsError: unknown) {
          if (import.meta.env.DEV) {
            console.error('Portfolio collections load failed:', collectionsError)
          }
        }
      } catch (error: unknown) {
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
      }
    }

    void loadPortfolio()

    return () => {
      mounted = false
    }
  }, [loadProfile, loadCollections, reloadAttempt])

  return {
    ...portfolioState,
    retry,
  }
}
