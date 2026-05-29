import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import { LiquidSurface } from '@/ui/components/LiquidSurface'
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
  const glassContainer = useGlassContainer()
  return (
    <LiquidSurface
      variant="soft"
      layout="inline"
      overLight={false}
      cornerRadius={cornerRadius}
      translucent
      mouseContainer={glassContainer}
      wrapperClassName={clsx('max-w-full', className)}
      padding="0"
    >
      <div className={contentClassName}>{children}</div>
    </LiquidSurface>
  )
}
