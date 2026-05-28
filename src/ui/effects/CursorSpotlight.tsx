import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'

export function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, var(--spotlight-color), transparent 65%)`

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    function onMove(event: PointerEvent) {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [prefersReducedMotion, x, y])

  if (prefersReducedMotion) {
    return null
  }

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background }}
    />
  )
}
