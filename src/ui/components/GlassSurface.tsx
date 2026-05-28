import type { ComponentProps, ReactNode } from 'react'
import { clsx } from 'clsx'
import { LiquidSurface } from '@/ui/components/LiquidSurface'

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
  /** When true, keeps the liquid effect but forces a transparent fill (no gray/white panels). */
  translucent?: boolean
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
  translucent = true,
}: GlassSurfaceProps) {
  return (
    <LiquidSurface
      variant={variant}
      overLight={false}
      centered={centered}
      className={clsx(
        translucent && 'glass-translucent',
        hoverable && 'glass-surface-hover',
        className,
      )}
      {...(padding ? { padding } : {})}
      {...(cornerRadius !== undefined ? { cornerRadius } : {})}
      {...(wrapperClassName ? { wrapperClassName } : {})}
    >
      {children}
    </LiquidSurface>
  )
}
