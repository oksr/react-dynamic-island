import { motion, AnimatePresence } from 'motion/react'
import { useDynamicIsland } from '../island'

export default function CallButton() {
  const { state, setState } = useDynamicIsland()
  const visible = state === 'idle'

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={() => setState('incoming')}
          style={{
            position: 'fixed',
            top: 'calc(50% + 60px)',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '13px 28px',
            borderRadius: 999,
            backgroundColor: 'rgba(52,199,89,0.15)',
            border: '1px solid rgba(52,199,89,0.35)',
            color: '#34c759',
            fontSize: 15,
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'inherit',
            letterSpacing: '0.01em',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
          Simulate call
        </motion.button>
      )}
    </AnimatePresence>
  )
}
