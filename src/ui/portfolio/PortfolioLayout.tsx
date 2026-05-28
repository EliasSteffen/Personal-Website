import { PageStatusCard } from '@/ui/components/PageStatusCard'
import { PortfolioShell } from '@/ui/portfolio/PortfolioShell'
import {
  PublicPortfolioProvider,
  usePortfolioContext,
} from '@/ui/portfolio/PublicPortfolioProvider'

function PortfolioLayoutContent() {
  const { state, errorMessage } = usePortfolioContext()

  if (state === 'error') {
    return (
      <PageStatusCard
        title="Something went wrong"
        description={
          errorMessage ??
          'We could not load portfolio data right now. Please try again later.'
        }
        actionLabel="Try again"
        actionTo="/"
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
