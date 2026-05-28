import { APP_TITLE, ROUTES, ROUTE_TITLES } from '@/config/constants'
import { ExperienceTimeline } from '@/ui/components/ExperienceTimeline'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { SectionIntro } from '@/ui/portfolio/SectionIntro'
import { useResolvedPortfolio } from '@/ui/portfolio/PublicPortfolioProvider'
import { SECTION_CONTAINER } from '@/ui/theme/tokens'

export function ExperiencePage() {
  const { resolvedData, isLoading } = useResolvedPortfolio()

  useDocumentMetadata({
    title: `${ROUTE_TITLES[ROUTES.EXPERIENCE]} | ${APP_TITLE}`,
    description: 'Career timeline — roles, organizations, and impact.',
  })

  return (
    <div>
      <div className={SECTION_CONTAINER}>
        <SectionIntro
          eyebrow="Experience"
          title="Where I've built momentum"
          description="A timeline of roles — including overlap when life got interesting."
        />
      </div>

      {isLoading ? (
        <div className={`${SECTION_CONTAINER} pb-12`}>
          <div className="h-96 animate-pulse rounded-2xl bg-[var(--skeleton-bg)]" />
        </div>
      ) : (
        <ExperienceTimeline items={resolvedData.experiences} embedded />
      )}
    </div>
  )
}
