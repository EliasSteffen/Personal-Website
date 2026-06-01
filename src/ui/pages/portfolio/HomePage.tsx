import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  APP_TITLE,
  PORTFOLIO_NAV_ITEMS,
  ROUTES,
  ROUTE_TITLES,
} from '@/config/constants'
import { GlassChip } from '@/ui/components/GlassChip'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { KineticText } from '@/ui/effects/KineticText'
import { useDocumentMetadata } from '@/ui/hooks/useDocumentMetadata'
import { HeroVisual } from '@/ui/portfolio/HeroVisual'
import { useResolvedPortfolio } from '@/ui/portfolio/PublicPortfolioProvider'
import { ScrollIndicator } from '@/ui/portfolio/ScrollIndicator'
import {
  BUTTON_PRIMARY,
  DISPLAY_GRADIENT,
  FOCUS_RING,
  LABEL_CAPS,
  SECTION_CONTAINER,
  SKELETON,
  TEXT_HEADING,
  TEXT_MUTED,
  TEXT_SUBTLE,
} from '@/ui/theme/tokens'

const QUICK_LINKS = PORTFOLIO_NAV_ITEMS.filter((item) => item.to !== ROUTES.HOME)

export function HomePage() {
  const { resolvedData, isLoading } = useResolvedPortfolio()
  const prefersReducedMotion = useReducedMotion()
  const profile = resolvedData.profile
  const featuredCount = resolvedData.projects.filter((p) => p.featured).length
  const skillTags = resolvedData.skills.flatMap((category) => category.skills).slice(0, 16)
  const featuredProject = resolvedData.projects.find((p) => p.featured)

  useDocumentMetadata({
    title: `${ROUTE_TITLES[ROUTES.HOME]} | ${APP_TITLE}`,
    description: profile?.bio ?? 'Personal portfolio — products, experience, and craft.',
  })

  const displayName = profile?.fullName ?? APP_TITLE
  const headline =
    profile?.title ??
    'Building polished, accessible, and secure digital products.'

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className={`${SECTION_CONTAINER} relative grid min-h-[calc(100dvh-5rem)] items-center gap-12 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-14`}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <GlassChip
                contentClassName={`${LABEL_CAPS} inline-flex items-center gap-2 px-4 py-2`}
              >
                <Sparkles className="size-3.5 text-violet-500" aria-hidden />
                Portfolio · {new Date().getFullYear()}
              </GlassChip>
            </motion.div>

            <h1 className="font-display mt-8 text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              <motion.span
                className={`mb-2 block text-[clamp(1rem,2.5vw,1.35rem)] font-medium ${TEXT_SUBTLE}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Hello, I&apos;m
              </motion.span>
              <span className="block text-[clamp(3rem,9vw,6.5rem)] leading-[0.95]">
                {isLoading ? (
                  <span className={DISPLAY_GRADIENT}>…</span>
                ) : (
                  <KineticText
                    text={displayName}
                    delay={0.35}
                    className={`${DISPLAY_GRADIENT} text-glow`}
                  />
                )}
              </span>
            </h1>

            <motion.p
              className={`mt-8 max-w-xl text-xl leading-relaxed sm:text-2xl ${TEXT_MUTED}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.55 }}
            >
              {isLoading ? (
                <span className={`inline-block h-8 w-full max-w-xl ${SKELETON}`} />
              ) : (
                headline
              )}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <Link to={ROUTES.PROJECTS} className={`${BUTTON_PRIMARY} btn-primary-glow`}>
                View work
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <GlassChip>
                <Link
                  to={ROUTES.ABOUT}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--fg-body)] transition hover:text-[var(--fg-heading)] ${FOCUS_RING}`}
                >
                  My story
                </Link>
              </GlassChip>
            </motion.div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Projects', value: resolvedData.projects.length },
                { label: 'Roles', value: resolvedData.experiences.length },
                { label: 'Certs', value: resolvedData.certificates.length },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.08, duration: 0.45 }}
                >
                  <GlassSurface variant="soft" stat hoverable className="px-4 py-5">
                    <p className={`text-3xl font-bold tabular-nums ${TEXT_HEADING}`}>
                      {isLoading ? '—' : stat.value}
                    </p>
                    <p className={`mt-1 text-sm ${TEXT_SUBTLE}`}>{stat.label}</p>
                  </GlassSurface>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroVisual
              {...(profile?.avatarUrl ? { avatarUrl: profile.avatarUrl } : {})}
              alt={profile?.fullName ? `${profile.fullName} portrait` : 'Portfolio hero visual'}
            />
          </motion.div>
        </div>

        <div className="flex justify-center pb-6">
          <ScrollIndicator />
        </div>
      </section>

      {featuredProject && !isLoading ? (
        <section className={`${SECTION_CONTAINER} py-10`}>
          <GlassSurface
            variant="elevated"
            hoverable
            className="overflow-hidden rounded-3xl"
          >
            <div className="grid md:grid-cols-2">
              {featuredProject.coverImageUrl ? (
                <div className="relative min-h-[220px] md:min-h-[280px]">
                  <img
                    src={featuredProject.coverImageUrl}
                    alt=""
                    width={840}
                    height={360}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--page-bg)]/90 md:bg-gradient-to-r" />
                </div>
              ) : null}
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <p className={LABEL_CAPS}>Featured build</p>
                <h2 className={`font-display mt-3 text-3xl font-bold ${TEXT_HEADING}`}>
                  {featuredProject.name}
                </h2>
                <p className={`mt-3 ${TEXT_MUTED}`}>{featuredProject.summary}</p>
                <Link
                  to={ROUTES.PROJECTS}
                  className={`${BUTTON_PRIMARY} btn-primary-glow mt-6 w-fit`}
                >
                  Explore projects
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </GlassSurface>
        </section>
      ) : null}

      {skillTags.length > 0 || isLoading ? (
        <section className="relative py-6" aria-label="Skills preview">
          <GlassSurface variant="soft" wrapperClassName="w-full" className="py-10">
            <div className="marquee-fade flex whitespace-nowrap">
              <div className="animate-marquee flex gap-10 px-4">
                {[...skillTags, ...skillTags].map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="font-display text-2xl font-semibold uppercase tracking-[0.2em] text-[var(--fg-subtle)] opacity-60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </GlassSurface>
        </section>
      ) : null}

      <section className={`${SECTION_CONTAINER} py-20`}>
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className={LABEL_CAPS}>Explore</p>
            <h2 className={`font-display mt-2 text-3xl font-bold sm:text-4xl ${TEXT_HEADING}`}>
              Every chapter,
              <span className={`${DISPLAY_GRADIENT} block`}>its own universe</span>
            </h2>
          </div>
          {!isLoading && featuredCount > 0 ? (
            <p className={`hidden text-sm sm:block ${TEXT_SUBTLE}`}>
              {featuredCount} featured project{featuredCount === 1 ? '' : 's'}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map((link, index) => (
            <motion.div
              key={link.to}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <GlassSurface variant="soft" hoverable className="h-full min-h-[160px] rounded-2xl">
                <Link
                  to={link.to}
                  className="group flex h-full flex-col justify-between p-6"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-500">
                    0{index + 1}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-xl font-semibold transition group-hover:text-violet-600 ${TEXT_HEADING}`}
                    >
                      {link.label}
                    </h3>
                    <span
                      className={`mt-3 inline-flex items-center gap-1 text-sm transition group-hover:translate-x-1 group-hover:text-cyan-600 ${TEXT_SUBTLE}`}
                    >
                      Enter
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </GlassSurface>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
