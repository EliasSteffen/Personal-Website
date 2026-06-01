import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import heroArt from '@/assets/hero.png'
import { AdaptiveLiquidSurface } from '@/ui/components/AdaptiveLiquidSurface'
import { CssGlassSurface } from '@/ui/components/CssGlassSurface'
import { GlassChip } from '@/ui/components/GlassChip'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'

interface HeroVisualProps {
  avatarUrl?: string | undefined
  alt: string
}

const HERO_WIDTH = 400
const HERO_HEIGHT = 500

function HeroImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
      <img
        src={src}
        alt={alt}
        width={HERO_WIDTH}
        height={HERO_HEIGHT}
        className="h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-image-shine" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--page-bg)] via-transparent to-transparent opacity-70" />
    </div>
  )
}

export function HeroVisual({ avatarUrl, alt }: HeroVisualProps) {
  const prefersReducedMotion = useReducedMotion()
  const enhanced = useEnhancedVisuals()
  const glassContainer = useGlassContainer()
  const ref = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 120, damping: 18 })
  const springY = useSpring(pointerY, { stiffness: 120, damping: 18 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10])
  const imageSrc = avatarUrl ?? heroArt
  const useTilt = enhanced && !prefersReducedMotion

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!useTilt || !ref.current) {
      return
    }
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function onLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  let card: ReactNode
  if (useTilt) {
    card = (
      <motion.div style={{ rotateX, rotateY }}>
        <HeroImage src={imageSrc} alt={alt} />
      </motion.div>
    )
  } else {
    card = <HeroImage src={imageSrc} alt={alt} />
  }

  const frameClassName = 'w-full overflow-hidden rounded-[1.75rem]'
  const frame = enhanced ? (
    <AdaptiveLiquidSurface
      variant="elevated"
      translucent
      cornerRadius={28}
      mouseContainer={glassContainer}
      wrapperClassName="w-full"
      className={frameClassName}
      padding="0"
    >
      {card}
    </AdaptiveLiquidSurface>
  ) : (
    <CssGlassSurface
      variant="elevated"
      cornerRadius={28}
      wrapperClassName="w-full"
      className={frameClassName}
      padding="0"
    >
      {card}
    </CssGlassSurface>
  )

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
      {...(useTilt ? { onPointerMove: onMove, onPointerLeave: onLeave } : {})}
      style={useTilt ? { perspective: 1200 } : undefined}
    >
      {enhanced ? (
        <>
          <div className="hero-orbit-ring" aria-hidden />
          <div className="hero-orbit-ring hero-orbit-ring--delayed" aria-hidden />
        </>
      ) : null}
      {frame}
      {prefersReducedMotion || !enhanced ? (
        <div className="absolute -right-4 top-8 hidden lg:block">
          <GlassChip contentClassName="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-300">
            Available
          </GlassChip>
        </div>
      ) : (
        <motion.div
          className="absolute -right-4 top-8 hidden lg:block"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <GlassChip contentClassName="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-300">
            Available
          </GlassChip>
        </motion.div>
      )}
    </div>
  )
}
