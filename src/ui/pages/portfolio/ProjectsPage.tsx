import { format, parseISO } from 'date-fns'
import { Code2, ExternalLink } from 'lucide-react'
import { APP_TITLE, ROUTES, ROUTE_TITLES, UI_LIMITS } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { SectionIntro } from '@/ui/portfolio/SectionIntro'
import { useResolvedPortfolio } from '@/ui/portfolio/PublicPortfolioProvider'
import {
  BORDER_SUBTLE,
  FOCUS_RING,
  SECTION_CONTAINER,
  SKELETON,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
  TEXT_SUBTLE,
} from '@/ui/theme/tokens'

export function ProjectsPage() {
  const { resolvedData, isLoading } = useResolvedPortfolio()
  const featured = resolvedData.projects.filter((p) => p.featured)
  const rest = resolvedData.projects.filter((p) => !p.featured)

  useDocumentMetadata({
    title: `${ROUTE_TITLES[ROUTES.PROJECTS]} | ${APP_TITLE}`,
    description: 'Selected projects — featured work and full archive.',
  })

  return (
    <div className={`${SECTION_CONTAINER} pb-12`}>
      <SectionIntro
        eyebrow="Work"
        title="Projects that tell a story"
        description="From concept to ship — each build reflects how I think about systems, UX, and detail."
      />

      <section className="mb-16" aria-labelledby="featured-heading">
        <h2
          id="featured-heading"
          className={`font-display mb-6 text-2xl font-semibold ${TEXT_HEADING}`}
        >
          Featured
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {isLoading ? (
            <>
              <div className={`h-72 md:col-span-2 ${SKELETON}`} />
              <div className={`h-64 ${SKELETON}`} />
              <div className={`h-64 ${SKELETON}`} />
            </>
          ) : (
            featured.slice(0, UI_LIMITS.FEATURED_PROJECTS_MAX).map((project, index) => (
              <GlassSurface
                key={project.id}
                variant="soft"
                hoverable
                {...(index === 0 ? { wrapperClassName: 'md:col-span-2' } : {})}
                className="group overflow-hidden rounded-2xl"
              >
                <article>
                  {project.coverImageUrl ? (
                    <div className="relative aspect-[21/9] overflow-hidden">
                      <img
                        src={project.coverImageUrl}
                        alt=""
                        width={840}
                        height={360}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--page-bg)] via-[var(--page-bg)]/40 to-transparent" />
                    </div>
                  ) : null}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className={`font-display text-2xl font-semibold ${TEXT_HEADING}`}>
                        {project.name}
                      </h3>
                      <div className="flex gap-2">
                        {project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`rounded-full border p-2 transition hover:text-[var(--fg-heading)] ${BORDER_SUBTLE} ${TEXT_MUTED} ${FOCUS_RING}`}
                            aria-label={`${project.name} repository`}
                          >
                            <Code2 className="size-4" />
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`rounded-full border p-2 transition hover:text-[var(--fg-heading)] ${BORDER_SUBTLE} ${TEXT_MUTED} ${FOCUS_RING}`}
                            aria-label={`${project.name} live site`}
                          >
                            <ExternalLink className="size-4" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                    <p className={`mt-3 ${TEXT_BODY}`}>{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-700 dark:text-violet-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </GlassSurface>
            ))
          )}
          {!isLoading && featured.length === 0 ? (
            <p className={TEXT_MUTED}>No featured projects yet.</p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="archive-heading">
        <h2
          id="archive-heading"
          className={`font-display mb-6 text-2xl font-semibold ${TEXT_HEADING}`}
        >
          Archive
        </h2>
        <ul className="space-y-4">
          {isLoading ? (
            <>
              <li className={`h-24 ${SKELETON}`} />
              <li className={`h-24 ${SKELETON}`} />
            </>
          ) : (
            rest.map((project) => (
              <li key={project.id}>
                <GlassSurface
                  variant="soft"
                  hoverable
                  className="rounded-xl p-5 sm:p-6"
                >
                  <article className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className={`font-semibold ${TEXT_HEADING}`}>{project.name}</h3>
                      <p className={`mt-1 text-sm ${TEXT_BODY}`}>{project.summary}</p>
                    </div>
                    <p className={`shrink-0 text-xs ${TEXT_SUBTLE}`}>
                      {format(parseISO(project.startDate), 'yyyy')}
                      {project.endDate
                        ? ` – ${format(parseISO(project.endDate), 'yyyy')}`
                        : ' – present'}
                    </p>
                  </article>
                </GlassSurface>
              </li>
            ))
          )}
          {!isLoading && rest.length === 0 ? (
            <li className={TEXT_MUTED}>No additional projects in the archive.</li>
          ) : null}
        </ul>
      </section>
    </div>
  )
}
