import type { ComponentProps, ReactNode } from 'react'
import LiquidGlass from 'liquid-glass-react'

type LiquidSurfaceVariant = 'default' | 'elevated' | 'soft'
type LiquidGlassProps = ComponentProps<typeof LiquidGlass>

interface LiquidSurfaceProps {
  children?: ReactNode
  variant?: LiquidSurfaceVariant
  className?: string
  wrapperClassName?: string
  centered?: boolean
  padding?: string
  cornerRadius?: number
  overLight?: boolean
}

const VARIANT_CONFIG: Record<
  LiquidSurfaceVariant,
  Pick<
    LiquidGlassProps,
    | 'mode'
    | 'displacementScale'
    | 'blurAmount'
    | 'saturation'
    | 'aberrationIntensity'
    | 'cornerRadius'
  >
> = {
  elevated: {
    mode: 'polar',
    displacementScale: 62,
    blurAmount: 0.09,
    saturation: 150,
    aberrationIntensity: 1.8,
    cornerRadius: 28,
  },
  default: {
    mode: 'polar',
    displacementScale: 54,
    blurAmount: 0.08,
    saturation: 145,
    aberrationIntensity: 1.5,
    cornerRadius: 24,
  },
  soft: {
    mode: 'standard',
    displacementScale: 46,
    blurAmount: 0.07,
    saturation: 138,
    aberrationIntensity: 1.2,
    cornerRadius: 20,
  },
}

const IN_FLOW_STYLE = {
  position: 'relative',
  top: 'auto',
  left: 'auto',
} as const

export function LiquidSurface({
  children,
  variant = 'default',
  className,
  wrapperClassName,
  centered = false,
  padding,
  cornerRadius,
  overLight = false,
}: LiquidSurfaceProps) {
  const { cornerRadius: variantCornerRadius, ...glassConfig } = VARIANT_CONFIG[variant]
  const resolvedCornerRadius: number = cornerRadius ?? variantCornerRadius ?? 24
  const rootClass = [
    'liquid-glass-root',
    centered ? 'liquid-glass-root--centered' : 'liquid-glass-root--flow',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ')

  const glassClass = [centered ? 'w-fit max-w-full' : 'w-full max-w-full', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={rootClass}>
      <LiquidGlass
        {...glassConfig}
        cornerRadius={resolvedCornerRadius}
        elasticity={0}
        overLight={overLight}
        className={glassClass}
        style={IN_FLOW_STYLE}
        {...(padding ? { padding } : {})}
      >
        {children}
      </LiquidGlass>
    </div>
  )
}
