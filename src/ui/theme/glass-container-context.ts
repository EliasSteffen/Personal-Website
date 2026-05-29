import { createContext, type RefObject } from 'react'

export interface GlassContainerContextValue {
  containerRef: RefObject<HTMLDivElement | null>
}

export const GlassContainerContext = createContext<GlassContainerContextValue | null>(null)
