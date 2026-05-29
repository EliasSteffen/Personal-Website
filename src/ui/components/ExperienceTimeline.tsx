import { format, parseISO } from 'date-fns'
import type { Experience } from '@/types'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { buildExperienceTimelineLayout } from '@/ui/components/experience-timeline-layout'
import {
  FOCUS_RING,
  SECTION_CONTAINER,
  TEXT_BODY,
  TEXT_HEADING,
  TEXT_MUTED,
} from '@/ui/theme/tokens'

interface ExperienceTimelineProps {
  items: Experience[]
  embedded?: boolean
}

function formatRange(startDate: string, endDate?: string): string {
  const start = format(parseISO(startDate), 'MMM yyyy')
  const end = endDate ? format(parseISO(endDate), 'MMM yyyy') : 'Present'
  return `${start} - ${end}`
}

function ExperienceCard({ item }: { item: Experience }) {
  return (
    <GlassSurface variant="soft" nested hoverable className="rounded-2xl p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-violet-500">
        {formatRange(item.startDate, item.endDate)}
      </p>
      <h3 className={`font-display mt-2 text-lg font-semibold ${TEXT_HEADING}`}>
        {item.role}
      </h3>
      <p className={`text-sm ${TEXT_MUTED}`}>{item.organization}</p>
      <ul className={`mt-4 space-y-2 border-t pt-4 text-sm ${TEXT_BODY} border-[var(--border-subtle)]`}>
        {item.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span className="text-violet-500" aria-hidden>
              —
            </span>
            {highlight}
          </li>
        ))}
      </ul>
    </GlassSurface>
  )
}

export function ExperienceTimeline({ items, embedded = false }: ExperienceTimelineProps) {
  const layout = buildExperienceTimelineLayout(items)

  return (
    <section
      aria-labelledby={embedded ? undefined : 'experience-heading'}
      className={embedded ? 'pb-12' : 'py-14'}
    >
      <div className={SECTION_CONTAINER}>
        {!embedded ? (
          <header className="mb-8 flex items-center justify-between gap-4">
            <h2
              id="experience-heading"
              className={`font-display text-2xl font-semibold ${TEXT_HEADING}`}
            >
              Experience Timeline
            </h2>
            {layout.hasOverlap ? (
              <p className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-600 dark:text-violet-200">
                Concurrent roles detected
              </p>
            ) : null}
          </header>
        ) : layout.hasOverlap ? (
          <p className="mb-6 inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-600 dark:text-violet-200">
            Concurrent roles detected
          </p>
        ) : null}

        <GlassSurface
          variant="elevated"
          wrapperClassName="hidden md:block"
          className="rounded-[1.75rem] p-6"
        >
          <div
            data-testid="timeline-desktop-lanes"
            className="grid gap-5"
            style={{
              gridTemplateColumns: `repeat(${Math.max(layout.lanes.length, 1)}, minmax(0, 1fr))`,
            }}
          >
            {layout.lanes.map((lane, laneIndex) => (
              <ol key={`lane-${laneIndex}`} className="space-y-4">
                {lane.map(({ item }) => (
                  <li key={item.id} tabIndex={0} className={FOCUS_RING}>
                    <ExperienceCard item={item} />
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </GlassSurface>

        <GlassSurface
          variant="elevated"
          wrapperClassName="md:hidden"
          className="rounded-[1.75rem] p-5"
        >
          <ol data-testid="timeline-mobile-stack" className="space-y-4">
            {layout.stackedItems.map((item) => (
              <li key={item.id} tabIndex={0} className={FOCUS_RING}>
                <ExperienceCard item={item} />
              </li>
            ))}
          </ol>
        </GlassSurface>
      </div>
    </section>
  )
}
