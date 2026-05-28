import { format, parseISO } from 'date-fns'
import { Award } from 'lucide-react'
import { APP_TITLE, ROUTES, ROUTE_TITLES } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { SectionIntro } from '@/ui/portfolio/SectionIntro'
import { useResolvedPortfolio } from '@/ui/portfolio/PublicPortfolioProvider'
import {
  SECTION_CONTAINER,
  SKELETON,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
  TEXT_SUBTLE,
} from '@/ui/theme/tokens'

export function CredentialsPage() {
  const { resolvedData, isLoading } = useResolvedPortfolio()
  const orderedSkills = [...resolvedData.skills].sort((a, b) => a.order - b.order)

  useDocumentMetadata({
    title: `${ROUTE_TITLES[ROUTES.CREDENTIALS]} | ${APP_TITLE}`,
    description: 'Certifications and skills — proof of craft and continuous learning.',
  })

  return (
    <div className={`${SECTION_CONTAINER} pb-12`}>
      <SectionIntro
        eyebrow="Credentials"
        title="Proof & precision"
        description="Formal recognition and the toolkit I reach for when the stakes are high."
      />

      <section className="mb-16" aria-labelledby="certs-heading">
        <h2
          id="certs-heading"
          className={`font-display mb-6 flex items-center gap-2 text-2xl font-semibold ${TEXT_HEADING}`}
        >
          <Award className="size-6 text-violet-500" aria-hidden />
          Certifications
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {isLoading ? (
            <>
              <li className={`h-48 ${SKELETON}`} />
              <li className={`h-48 ${SKELETON}`} />
            </>
          ) : (
            resolvedData.certificates.map((certificate) => (
              <li key={certificate.id}>
                <GlassSurface variant="soft" hoverable className="overflow-hidden rounded-2xl">
                  {certificate.imageUrl ? (
                    <img
                      src={certificate.imageUrl}
                      alt=""
                      className="aspect-video w-full object-cover"
                      loading="lazy"
                    />
                  ) : null}
                  <div className="p-5">
                    <h3 className={`font-semibold ${TEXT_HEADING}`}>{certificate.name}</h3>
                    <p className={`mt-1 text-sm ${TEXT_BODY}`}>{certificate.issuer}</p>
                    <p className={`mt-2 text-xs ${TEXT_SUBTLE}`}>
                      {format(parseISO(certificate.issuedAt), 'MMMM yyyy')}
                    </p>
                    {certificate.credentialUrl ? (
                      <a
                        href={certificate.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-sm text-violet-600 hover:text-violet-500 dark:text-violet-300 dark:hover:text-violet-200"
                      >
                        Verify credential →
                      </a>
                    ) : null}
                  </div>
                </GlassSurface>
              </li>
            ))
          )}
          {!isLoading && resolvedData.certificates.length === 0 ? (
            <li className={TEXT_MUTED}>No certifications listed yet.</li>
          ) : null}
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <h2
          id="skills-heading"
          className={`font-display mb-6 text-2xl font-semibold ${TEXT_HEADING}`}
        >
          Skills
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {isLoading ? (
            <>
              <div className={`h-32 ${SKELETON}`} />
              <div className={`h-32 ${SKELETON}`} />
            </>
          ) : (
            orderedSkills.map((category) => (
              <GlassSurface key={category.id} variant="soft" className="rounded-2xl p-6">
                <h3 className={`font-display text-lg font-semibold ${TEXT_HEADING}`}>
                  {category.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <span
                        className={`rounded-full border px-3 py-1.5 text-sm ${TEXT_BODY} border-[var(--border-subtle)] bg-[var(--surface-muted)]`}
                      >
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </GlassSurface>
            ))
          )}
          {!isLoading && orderedSkills.length === 0 ? (
            <p className={TEXT_MUTED}>No skill categories yet.</p>
          ) : null}
        </div>
      </section>
    </div>
  )
}
