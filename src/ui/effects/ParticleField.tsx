import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useTheme } from '@/ui/theme/ThemeProvider'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const PARTICLE_COUNT = 72
const LINK_DISTANCE = 120

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { theme } = useTheme()

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const element = canvasRef.current
    const context = element?.getContext('2d')
    if (!element || !context) {
      return
    }

    const canvas: HTMLCanvasElement = element
    const ctx: CanvasRenderingContext2D = context

    let frame = 0
    let particles: Particle[] = []

    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.6 + 0.4,
      }))
    }

    function draw() {
      const width = window.innerWidth
      const height = window.innerHeight
      ctx.clearRect(0, 0, width, height)

      const dotColor =
        theme === 'dark' ? 'rgba(196, 181, 253, 0.55)' : 'rgba(109, 40, 217, 0.45)'
      const lineColor =
        theme === 'dark' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(109, 40, 217, 0.1)'

      for (const particle of particles) {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1
        }
        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1
        }

        ctx.beginPath()
        ctx.fillStyle = dotColor
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]!
          const b = particles[j]!
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.hypot(dx, dy)

          if (distance < LINK_DISTANCE) {
            ctx.beginPath()
            ctx.strokeStyle = lineColor
            ctx.lineWidth = 1 - distance / LINK_DISTANCE
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      frame = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [prefersReducedMotion, theme])

  if (prefersReducedMotion) {
    return null
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  )
}
