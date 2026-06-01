import type { ReactNode } from 'react'
import { clsx } from 'clsx'

export type CssGlassVariant = 'default' | 'elevated' | 'soft'

interface CssGlassSurfaceProps {
  children?: ReactNode
  variant?: CssGlassVariant
  layout?: 'block' | 'inline'
  className?: string
  wrapperClassName?: string
  padding?: string
  cornerRadius?: number
  hoverable?: boolean
  nested?: boolean
  stat?: boolean
}

const VARIANT_RADIUS: Record<CssGlassVariant, number> = {
  elevated: 28,
  default: 24,
  soft: 20,
}

export function CssGlassSurface({
  children,
  variant = 'soft',
  layout = 'block',
  className,
  wrapperClassName,
  padding,
  cornerRadius,
  hoverable = false,
  nested = false,
  stat = false,
}: CssGlassSurfaceProps) {
  const radius = cornerRadius ?? VARIANT_RADIUS[variant]

  return (
    <div
      className={clsx(
        'css-glass-root',
        layout === 'inline' && 'css-glass-root--inline',
        nested && 'css-glass-root--nested',
        stat && 'css-glass-root--stat',
        wrapperClassName,
      )}
    >
      <div
        className={clsx(
          'css-glass-panel glass-depth w-full min-w-0',
          className,
          hoverable && 'glass-surface-hover',
        )}
        style={{
          borderRadius: radius,
          ...(padding ? { padding } : {}),
        }}
      >
        {children}
      </div>
    </div>
  )
}
