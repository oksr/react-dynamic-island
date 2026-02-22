import { motion } from 'motion/react'

const variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay: 0.1 } },
  exit: { opacity: 0 },
}

export default function Idle() {
  return <motion.div variants={variants} initial="hidden" animate="visible" exit="exit" />
}
