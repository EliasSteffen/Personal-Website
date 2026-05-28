import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { TEXT_SUBTLE } from '@/ui/theme/tokens'

export function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return null
  }

  return (
    <motion.div
      className={`mt-12 flex flex-col items-center gap-2 ${TEXT_SUBTLE}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6 }}
    >
      <span className="text-xs font-medium uppercase tracking-[0.25em]">Scroll</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="size-5" aria-hidden />
      </motion.div>
    </motion.div>
  )
}
