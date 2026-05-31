import { PageStatusCard } from '@/ui/components/PageStatusCard'
import { PortfolioLoadingScreen } from '@/ui/portfolio/PortfolioLoadingScreen'
import { PortfolioShell } from '@/ui/portfolio/PortfolioShell'
import {
  PublicPortfolioProvider,
  usePortfolioContext,
} from '@/ui/portfolio/PublicPortfolioProvider'

function PortfolioLayoutContent() {
  const { state, errorMessage, retry } = usePortfolioContext()

  if (state === 'loading') {
    return <PortfolioLoadingScreen />
  }

  if (state === 'error') {
    return (
      <PageStatusCard
        title="Couldn't load the site"
        description={
          errorMessage ??
          "We couldn't load the site right now. Please try again in a moment."
        }
        actionLabel="Try again"
        onActionClick={retry}
      />
    )
  }

  return <PortfolioShell />
}

export function PortfolioLayout() {
  return (
    <PublicPortfolioProvider>
      <PortfolioLayoutContent />
    </PublicPortfolioProvider>
  )
}
