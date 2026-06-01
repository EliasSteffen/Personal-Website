import type { ComponentProps, ReactNode, RefObject } from 'react'
import { clsx } from 'clsx'
import { AdaptiveLiquidSurface } from '@/ui/components/AdaptiveLiquidSurface'
import { CssGlassSurface } from '@/ui/components/CssGlassSurface'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'

type LiquidSurfaceVariant = ComponentProps<typeof AdaptiveLiquidSurface>['variant']

interface GlassSurfaceProps {
  children?: ReactNode
  variant?: LiquidSurfaceVariant
  className?: string
  wrapperClassName?: string
  centered?: boolean
  padding?: string
  cornerRadius?: number
  hoverable?: boolean
  mouseContainer?: RefObject<HTMLElement | null> | null
  overLight?: boolean
  translucent?: boolean
  nested?: boolean
  stat?: boolean
}

export function GlassSurface({
  children,
  variant = 'soft',
  className,
  wrapperClassName,
  centered = false,
  padding,
  cornerRadius,
  hoverable = false,
  mouseContainer,
  overLight = false,
  translucent = true,
  nested = false,
  stat = false,
}: GlassSurfaceProps) {
  const enhanced = useEnhancedVisuals()
  const contextContainer = useGlassContainer()
  const resolvedMouseContainer = mouseContainer ?? contextContainer

  const rootClass = clsx(
    wrapperClassName,
    nested && 'liquid-glass-root--nested',
    stat && 'liquid-glass-root--stat',
  )

  const inner = (
    <div className={clsx('w-full min-w-0', className, hoverable && 'glass-surface-hover')}>
      {children}
    </div>
  )

  if (!enhanced) {
    return (
      <CssGlassSurface
        variant={variant}
        wrapperClassName={rootClass}
        {...(padding ? { padding } : {})}
        {...(cornerRadius !== undefined ? { cornerRadius } : {})}
        hoverable={hoverable}
        nested={nested}
        stat={stat}
      >
        {inner}
      </CssGlassSurface>
    )
  }

  return (
    <AdaptiveLiquidSurface
      variant={variant}
      overLight={overLight}
      centered={centered}
      translucent={translucent}
      mouseContainer={resolvedMouseContainer}
      {...(padding ? { padding } : {})}
      {...(cornerRadius !== undefined ? { cornerRadius } : {})}
      {...(rootClass ? { wrapperClassName: rootClass } : {})}
    >
      {inner}
    </AdaptiveLiquidSurface>
  )
}
