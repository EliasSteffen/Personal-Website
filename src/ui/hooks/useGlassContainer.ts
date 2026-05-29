import { useContext } from 'react'
import { GlassContainerContext } from '@/ui/theme/glass-container-context'

export function useGlassContainer() {
  const context = useContext(GlassContainerContext)
  return context?.containerRef ?? null
}
