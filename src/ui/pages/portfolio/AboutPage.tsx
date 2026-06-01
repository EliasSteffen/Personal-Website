import { format, parseISO } from 'date-fns'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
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
} from '@/ui/theme/tokens'

export function AboutPage() {
  const { resolvedData, isLoading } = useResolvedPortfolio()
  const profile = resolvedData.profile
  const prefersReducedMotion = useReducedMotion()

  useDocumentMetadata({
    title: `${ROUTE_TITLES[ROUTES.ABOUT]} | ${APP_TITLE}`,
    description: profile?.bio ?? 'About me — background, focus, and what drives the work.',
  })

  return (
    <div className={`${SECTION_CONTAINER} pb-12`}>
      <SectionIntro
        eyebrow="About"
        title="The mind behind the craft"
        description="Engineering with empathy — every interface is a conversation, every system a promise kept."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-start">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassSurface variant="elevated" className="overflow-hidden rounded-2xl" padding="0">
            <div className="relative">
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/10"
                aria-hidden
              />
              {isLoading ? (
                <div className={`aspect-[4/5] w-full ${SKELETON}`} />
              ) : profile?.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.fullName} portrait`}
                  width={320}
                  height={400}
                  className="relative aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="relative flex aspect-[4/5] items-center justify-center bg-[var(--surface-muted)]/40">
                  <span className={`font-display text-6xl font-bold opacity-30 ${TEXT_HEADING}`}>
                    {profile?.fullName?.charAt(0) ?? 'E'}
                  </span>
                </div>
              )}
            </div>
          </GlassSurface>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <GlassSurface variant="soft" className="rounded-2xl p-6 sm:p-8">
            {isLoading ? (
              <div className="space-y-3">
                <div className={`h-4 w-full ${SKELETON}`} />
                <div className={`h-4 w-11/12 ${SKELETON}`} />
                <div className={`h-4 w-4/5 ${SKELETON}`} />
              </div>
            ) : (
              <article>
                <h2 className={`font-display text-2xl font-semibold ${TEXT_HEADING}`}>
                  {profile?.fullName ?? APP_TITLE}
                </h2>
                <p className="mt-2 text-violet-600 dark:text-violet-300">{profile?.title}</p>
                <p className={`mt-6 text-lg leading-relaxed ${TEXT_BODY}`}>
                  {profile?.bio ??
                    'Frontend engineer focused on architecture, UX quality, and testability.'}
                </p>
                <div
                  className={`mt-8 flex flex-wrap gap-4 border-t pt-8 text-sm ${TEXT_MUTED} border-[var(--border-subtle)]`}
                >
                  {profile?.location ? (
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4 text-violet-500" aria-hidden />
                      {profile.location}
                    </p>
                  ) : null}
                  {profile?.updatedAt ? (
                    <p>
                      Updated{' '}
                      <time dateTime={profile.updatedAt}>
                        {format(parseISO(profile.updatedAt), 'MMMM d, yyyy')}
                      </time>
                    </p>
                  ) : null}
                </div>
              </article>
            )}
          </GlassSurface>
        </motion.div>
      </div>
    </div>
  )
}
