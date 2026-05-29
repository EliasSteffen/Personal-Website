import { ADMIN_ENTITY_LABELS, ADMIN_ENTITY_KEYS } from '@/config/constants'
import { GlassSurface } from '@/ui/components/GlassSurface'
import { useGlassOverLight } from '@/ui/hooks/useGlassOverLight'
import { TEXT_HEADING, TEXT_SUBTLE } from '@/ui/theme/tokens'

interface DashboardProps {
  counts: {
    projects: number
    experiences: number
    certificates: number
    skills: number
  }
}

export function Dashboard({ counts }: DashboardProps) {
  const overLight = useGlassOverLight()
  const cards = [
    { key: ADMIN_ENTITY_KEYS.PROJECTS, count: counts.projects },
    { key: ADMIN_ENTITY_KEYS.EXPERIENCES, count: counts.experiences },
    { key: ADMIN_ENTITY_KEYS.CERTIFICATES, count: counts.certificates },
    { key: ADMIN_ENTITY_KEYS.SKILLS, count: counts.skills },
  ] as const

  return (
    <section aria-label="Dashboard summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <GlassSurface
          key={card.key}
          variant="default"
          overLight={overLight}
          stat
          cornerRadius={20}
          className="p-4"
        >
          <article>
            <p className={`text-xs font-semibold uppercase tracking-wide ${TEXT_SUBTLE}`}>
              {ADMIN_ENTITY_LABELS[card.key]}
            </p>
            <p className={`mt-2 text-3xl font-semibold tracking-tight ${TEXT_HEADING}`}>
              {card.count}
            </p>
          </article>
        </GlassSurface>
      ))}
    </section>
  )
}
