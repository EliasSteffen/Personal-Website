import { motion, useReducedMotion } from 'framer-motion'

interface KineticTextProps {
  text: string
  className?: string
  delay?: number
}

export function KineticText({ text, className, delay = 0 }: KineticTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const characters = [...text]

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className} aria-label={text}>
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: 40, rotateX: -90, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + index * 0.035,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden={char === ' ' ? undefined : true}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}
