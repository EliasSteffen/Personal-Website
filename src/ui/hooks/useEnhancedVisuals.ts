import { useMediaQuery } from '@/ui/hooks/useMediaQuery'

/** Desktop pointer devices get liquid glass, particles, and full ambient effects. */
export function useEnhancedVisuals(): boolean {
  return useMediaQuery('(min-width: 768px) and (hover: hover) and (pointer: fine)')
}
