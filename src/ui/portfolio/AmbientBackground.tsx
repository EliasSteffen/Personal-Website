import { AMBIENT_GRADIENT } from '@/ui/theme/tokens'

export function AmbientBackground() {
  return (
    <div className={AMBIENT_GRADIENT} aria-hidden>
      <div className="hero-burst" />
      <div className="aurora-layer aurora-layer--one" />
      <div className="aurora-layer aurora-layer--two" />
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <div className="ambient-orb--violet animate-float-orb absolute -left-[10%] top-[-6%] h-[520px] w-[520px] rounded-full blur-[140px]" />
      <div
        className="ambient-orb--cyan animate-float-orb absolute right-[-8%] top-[4%] h-[440px] w-[440px] rounded-full blur-[130px]"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="ambient-orb--fuchsia animate-float-orb absolute bottom-[-12%] left-[25%] h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{ animationDelay: '-12s' }}
      />
      <div className="noise-overlay" />
    </div>
  )
}
