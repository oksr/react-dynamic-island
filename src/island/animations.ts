import type { Variants } from 'motion/react'

/** Standard fade+blur enter/exit used for island activity content. */
export const contentVariants: Variants = {
  hidden:  { opacity: 0, filter: 'blur(4px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { delay: 0.15, duration: 0.2 } },
  exit:    { opacity: 0, filter: 'blur(4px)', transition: { duration: 0.08 } },
}
