import { useMemo, useRef, type ReactNode } from 'react'
import { GlassContainerContext } from '@/ui/theme/glass-container-context'

export function GlassContainerProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const value = useMemo(
    () => ({
      containerRef,
    }),
    [],
  )

  return (
    <GlassContainerContext.Provider value={value}>{children}</GlassContainerContext.Provider>
  )
}
