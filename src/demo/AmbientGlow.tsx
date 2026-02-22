import { motion } from 'motion/react'
import { useDynamicIsland, type IslandState } from '../island'
import { useReducedMotion } from '../island/useReducedMotion'

const GLOW_OPACITY: Record<IslandState, { neutral: number; incoming: number; active: number }> = {
  idle:         { neutral: 0.06, incoming: 0,    active: 0 },
  callIncoming: { neutral: 0,    incoming: 0.10, active: 0 },
  callActive:   { neutral: 0,    incoming: 0,    active: 0.08 },
  callExpanded: { neutral: 0,    incoming: 0,    active: 0.07 },
}

const glowStyle = {
  position: 'fixed' as const,
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 600,
  height: 300,
  pointerEvents: 'none' as const,
  filter: 'blur(40px)',
}

export default function AmbientGlow() {
  const { state } = useDynamicIsland()
  const reducedMotion = useReducedMotion()
  const o = GLOW_OPACITY[state]
  const t = reducedMotion ? { duration: 0 } : { type: 'spring' as const, stiffness: 40, damping: 20 }

  return (
    <>
      {/* Neutral / idle */}
      <motion.div
        aria-hidden
        animate={{ opacity: o.neutral }}
        transition={t}
        style={{ ...glowStyle, background: 'radial-gradient(ellipse at 50% 0%, rgba(180,180,190,1) 0%, transparent 70%)', zIndex: 0 }}
      />
      {/* Incoming — amber */}
      <motion.div
        aria-hidden
        animate={{ opacity: o.incoming }}
        transition={t}
        style={{ ...glowStyle, background: 'radial-gradient(ellipse at 50% 0%, rgba(230,120,0,1) 0%, transparent 70%)', zIndex: 0 }}
      />
      {/* Active — green */}
      <motion.div
        aria-hidden
        animate={{ opacity: o.active }}
        transition={t}
        style={{ ...glowStyle, background: 'radial-gradient(ellipse at 50% 0%, rgba(30,160,60,1) 0%, transparent 70%)', zIndex: 0 }}
      />
    </>
  )
}
