import { AMBIENT_GRADIENT } from '@/ui/theme/tokens'

/** Subdued ambient layer for admin CMS — lower orb opacity than public portfolio. */
export function AdminAmbientBackground() {
  return (
    <div className={`${AMBIENT_GRADIENT} admin-ambient`} aria-hidden>
      <div className="hero-burst opacity-60" />
      <div className="aurora-layer aurora-layer--one opacity-35" />
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="ambient-orb--violet animate-float-orb absolute -left-[10%] top-[-6%] h-[420px] w-[420px] rounded-full blur-[120px] opacity-50" />
      <div
        className="ambient-orb--cyan animate-float-orb absolute right-[-8%] top-[8%] h-[360px] w-[360px] rounded-full blur-[110px] opacity-40"
        style={{ animationDelay: '-6s' }}
      />
      <div className="noise-overlay opacity-20" />
    </div>
  )
}
