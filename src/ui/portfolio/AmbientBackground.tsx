import { clsx } from 'clsx'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'
import { AMBIENT_GRADIENT } from '@/ui/theme/tokens'

export function AmbientBackground() {
  const enhanced = useEnhancedVisuals()

  return (
    <div
      className={clsx(AMBIENT_GRADIENT, !enhanced && 'ambient-background--lite')}
      aria-hidden
    >
      <div className="hero-burst" />
      {enhanced ? (
        <>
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
        </>
      ) : (
        <>
          <div className="ambient-orb--violet absolute -left-[10%] top-[-6%] h-48 w-48 rounded-full opacity-40 blur-3xl sm:h-64 sm:w-64" />
          <div className="ambient-orb--cyan absolute right-[-8%] top-[4%] h-40 w-40 rounded-full opacity-35 blur-3xl sm:h-56 sm:w-56" />
        </>
      )}
    </div>
  )
}
