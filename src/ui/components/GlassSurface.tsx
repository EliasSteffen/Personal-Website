import type { ComponentProps, ReactNode, RefObject } from 'react'
import { clsx } from 'clsx'
import { LiquidSurface } from '@/ui/components/LiquidSurface'
import { useGlassContainer } from '@/ui/hooks/useGlassContainer'

type LiquidSurfaceVariant = ComponentProps<typeof LiquidSurface>['variant']

interface GlassSurfaceProps {
  children?: ReactNode
  variant?: LiquidSurfaceVariant
  className?: string
  wrapperClassName?: string
  centered?: boolean
  padding?: string
  cornerRadius?: number
  hoverable?: boolean
  /** Override shell mouse container; omit to use GlassContainerProvider. */
  mouseContainer?: RefObject<HTMLElement | null> | null
  overLight?: boolean
  /** When true, keeps the liquid effect but forces a transparent fill (no gray/white panels). */
  translucent?: boolean
  /** Inner card inside another glass panel — lighter shadow. */
  nested?: boolean
  /** Compact stat / metric tile. */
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
  const contextContainer = useGlassContainer()
  const resolvedMouseContainer = mouseContainer ?? contextContainer

  const rootClass = clsx(
    wrapperClassName,
    nested && 'liquid-glass-root--nested',
    stat && 'liquid-glass-root--stat',
  )

  return (
    <LiquidSurface
      variant={variant}
      overLight={overLight}
      centered={centered}
      translucent={translucent}
      mouseContainer={resolvedMouseContainer}
      {...(padding ? { padding } : {})}
      {...(cornerRadius !== undefined ? { cornerRadius } : {})}
      {...(rootClass ? { wrapperClassName: rootClass } : {})}
    >
      <div className={clsx('w-full min-w-0', className, hoverable && 'glass-surface-hover')}>
        {children}
      </div>
    </LiquidSurface>
  )
}
