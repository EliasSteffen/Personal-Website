import { PageStatusCard } from '@/ui/components/PageStatusCard'

export function NotFoundPage() {
  return (
    <PageStatusCard
      title="Page not found"
      description="The route you requested does not exist. Please return to the portfolio home page."
      actionLabel="Go to portfolio"
    />
  )
}
