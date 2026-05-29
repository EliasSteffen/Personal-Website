import { motion, useReducedMotion } from 'framer-motion'
import { LABEL_CAPS, TEXT_BODY, TEXT_HEADING } from '@/ui/theme/tokens'

interface SectionIntroProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionIntro({ eyebrow, title, description }: SectionIntroProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="relative mb-12 max-w-3xl">
      <div className="section-intro-glow mb-6 h-px w-24" aria-hidden />
      <motion.p
        className={LABEL_CAPS}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        className={`font-display mt-4 text-4xl font-bold tracking-[-0.02em] sm:text-5xl lg:text-6xl ${TEXT_HEADING}`}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
      >
        {title}
      </motion.h1>
      {description ? (
        <motion.p
          className={`mt-5 text-lg leading-relaxed ${TEXT_BODY}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {description}
        </motion.p>
      ) : null}
    </header>
  )
}
