import { Suspense, lazy, type ComponentProps } from 'react'
import { CssGlassSurface } from '@/ui/components/CssGlassSurface'
import { useEnhancedVisuals } from '@/ui/hooks/useEnhancedVisuals'

const LazyLiquidSurface = lazy(async () => {
  const module = await import('@/ui/components/LiquidSurface')
  return { default: module.LiquidSurface }
})

type LiquidSurfaceProps = ComponentProps<typeof LazyLiquidSurface>

function cssGlassPropsFromLiquid(props: LiquidSurfaceProps) {
  return {
    variant: props.variant ?? 'soft',
    ...(props.layout ? { layout: props.layout } : {}),
    ...(props.className ? { className: props.className } : {}),
    ...(props.wrapperClassName ? { wrapperClassName: props.wrapperClassName } : {}),
    ...(props.padding ? { padding: props.padding } : {}),
    ...(props.cornerRadius !== undefined ? { cornerRadius: props.cornerRadius } : {}),
  }
}

export function AdaptiveLiquidSurface(props: LiquidSurfaceProps) {
  const enhanced = useEnhancedVisuals()

  if (!enhanced) {
    return (
      <CssGlassSurface {...cssGlassPropsFromLiquid(props)}>{props.children}</CssGlassSurface>
    )
  }

  return (
    <Suspense
      fallback={
        <CssGlassSurface {...cssGlassPropsFromLiquid(props)}>{props.children}</CssGlassSurface>
      }
    >
      <LazyLiquidSurface {...props} />
    </Suspense>
  )
}
