import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'
import LiquidGlass from 'liquid-glass-react'

type LiquidSurfaceVariant = 'default' | 'elevated' | 'soft'
type LiquidGlassLayout = 'block' | 'inline'
type LiquidGlassProps = ComponentProps<typeof LiquidGlass>

interface LiquidSurfaceProps {
  children?: ReactNode
  variant?: LiquidSurfaceVariant
  /** block = navbar/cards (full width); inline = chips/pills */
  layout?: LiquidGlassLayout
  className?: string
  wrapperClassName?: string
  centered?: boolean
  padding?: string
  cornerRadius?: number
  overLight?: boolean
  /** Full-container frosted glass (no opaque white frame). */
  translucent?: boolean
  mouseContainer?: RefObject<HTMLElement | null> | null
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
    mode: 'prominent',
    displacementScale: 64,
    blurAmount: 0.02,
    saturation: 118,
    aberrationIntensity: 2,
    cornerRadius: 28,
  },
  default: {
    mode: 'polar',
    displacementScale: 54,
    blurAmount: 0.025,
    saturation: 118,
    aberrationIntensity: 1.6,
    cornerRadius: 24,
  },
  soft: {
    mode: 'standard',
    displacementScale: 48,
    blurAmount: 0.02,
    saturation: 115,
    aberrationIntensity: 1.3,
    cornerRadius: 20,
  },
}

/** In-flow layout: no elastic translate (library uses top/left 50% which breaks document flow). */
const IN_FLOW_GLASS_STYLE: CSSProperties = {
  position: 'relative',
  top: 0,
  left: 0,
  width: '100%',
}

export function LiquidSurface({
  children,
  variant = 'default',
  layout = 'block',
  className,
  wrapperClassName,
  centered = false,
  padding,
  cornerRadius,
  overLight = false,
  translucent = false,
  mouseContainer = null,
}: LiquidSurfaceProps) {
  const { cornerRadius: variantCornerRadius, ...baseGlassConfig } = VARIANT_CONFIG[variant]
  const glassConfig =
    layout === 'inline'
      ? {
          ...baseGlassConfig,
          blurAmount: 0,
          aberrationIntensity: 0.4,
          displacementScale: 28,
          saturation: 108,
        }
      : baseGlassConfig
  const resolvedCornerRadius: number = cornerRadius ?? variantCornerRadius ?? 24

  const rootClass = [
    'liquid-glass-root',
    layout === 'inline' ? 'liquid-glass-root--inline' : 'liquid-glass-root--block',
    layout === 'inline' && translucent ? 'liquid-glass-root--crisp' : '',
    centered ? 'liquid-glass-root--centered' : '',
    translucent ? 'liquid-glass-root--translucent' : '',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ')

  const glassClass = [
    'w-full max-w-full',
    translucent && 'glass-translucent',
    className,
  ]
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
        padding={padding ?? '0'}
        style={IN_FLOW_GLASS_STYLE}
        {...(mouseContainer ? { mouseContainer } : {})}
      >
        {children}
      </LiquidGlass>
    </div>
  )
}
