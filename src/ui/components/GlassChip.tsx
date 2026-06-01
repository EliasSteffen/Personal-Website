import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import { AdaptiveLiquidSurface } from '@/ui/components/AdaptiveLiquidSurface'
import { CssGlassSurface } from '@/ui/components/CssGlassSurface'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'

interface GlassChipProps {
  children: ReactNode
  className?: string
  contentClassName?: string
  cornerRadius?: number
}

export function GlassChip({
  children,
  className,
  contentClassName,
  cornerRadius = 999,
}: GlassChipProps) {
  const enhanced = useEnhancedVisuals()
  const glassContainer = useGlassContainer()
  const inner = <div className={contentClassName}>{children}</div>

  if (!enhanced) {
    return (
      <CssGlassSurface
        variant="soft"
        layout="inline"
        cornerRadius={cornerRadius}
        wrapperClassName={clsx('max-w-full', className)}
        padding="0"
      >
        {inner}
      </CssGlassSurface>
    )
  }

  return (
    <AdaptiveLiquidSurface
      variant="soft"
      layout="inline"
      overLight={false}
      cornerRadius={cornerRadius}
      translucent
      mouseContainer={glassContainer}
      wrapperClassName={clsx('max-w-full', className)}
      padding="0"
    >
      {inner}
    </AdaptiveLiquidSurface>
  )
}
