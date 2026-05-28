import { clsx } from 'clsx'
import { motion, useReducedMotion } from 'framer-motion'

interface KineticTextProps {
  text: string
  className?: string
  delay?: number
}

const WRAP_SAFE = 'inline-block max-w-full [overflow-wrap:normal] [word-break:keep-all]'

export function KineticText({ text, className, delay = 0 }: KineticTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const classes = clsx(WRAP_SAFE, className)

  if (prefersReducedMotion) {
    return <span className={classes}>{text}</span>
  }

  return (
    <motion.span
      className={classes}
      initial={{ opacity: 0, y: 40, rotateX: -90, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {text}
    </motion.span>
  )
}
