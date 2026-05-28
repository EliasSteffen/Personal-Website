import { ADMIN_ENTITY_LABELS, ADMIN_ENTITY_KEYS } from '@/config/constants'
import { LiquidSurface } from '@/ui/components/LiquidSurface'

interface DashboardProps {
  counts: {
    projects: number
    experiences: number
    certificates: number
    skills: number
  }
}

export function Dashboard({ counts }: DashboardProps) {
  const cards = [
    { key: ADMIN_ENTITY_KEYS.PROJECTS, count: counts.projects },
    { key: ADMIN_ENTITY_KEYS.EXPERIENCES, count: counts.experiences },
    { key: ADMIN_ENTITY_KEYS.CERTIFICATES, count: counts.certificates },
    { key: ADMIN_ENTITY_KEYS.SKILLS, count: counts.skills },
  ] as const

  return (
    <section aria-label="Dashboard summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <LiquidSurface
          key={card.key}
          variant="default"
          className="rounded-[1.25rem] p-4"
        >
          <article>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {ADMIN_ENTITY_LABELS[card.key]}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {card.count}
            </p>
          </article>
        </LiquidSurface>
      ))}
    </section>
  )
}
