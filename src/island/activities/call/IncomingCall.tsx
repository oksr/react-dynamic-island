import { motion } from 'motion/react'

const variants = {
  hidden: { opacity: 0, filter: 'blur(4px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { delay: 0.15, duration: 0.2 } },
  exit: { opacity: 0, filter: 'blur(4px)', transition: { duration: 0.08 } },
}

function PhoneDecline() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
    </svg>
  )
}

function PhoneAccept() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  )
}

interface IncomingCallProps {
  onAccept: () => void
  onDecline: () => void
  isReturning?: boolean
}

export default function IncomingCall({ onAccept, onDecline, isReturning = false }: IncomingCallProps) {
  const fadeIn = isReturning ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2, delay: 0.15 } }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      padding: '0 10px',
    }}>
      {/* Avatar + name — outside any fading wrapper so layoutId can hand them off cleanly */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <motion.img
          layoutId="avatar"
          src="https://i.pravatar.cc/150?img=20"
          alt="Grace Burgess"
          {...fadeIn}
          style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.15 }}
            style={{ fontSize: 11, color: '#8e8e93', fontWeight: 400, lineHeight: 1 }}
          >mobile</motion.span>
          <motion.span
            layoutId="caller-name"
            {...fadeIn}
            style={{ fontSize: 16, color: '#fff', fontWeight: 600, lineHeight: 1.3 }}
          >Grace Burgess</motion.span>
        </div>
      </div>

      {/* Buttons — own fading wrapper */}
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        exit="exit"
        style={{ display: 'flex', gap: 12 }}
      >
        <motion.button
          onClick={onDecline}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
          style={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            backgroundColor: '#ff3b30',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          aria-label="Decline call"
        >
          <PhoneDecline />
        </motion.button>
        <motion.button
          onClick={onAccept}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
          style={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            backgroundColor: '#34c759',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          aria-label="Accept call"
        >
          <motion.div
            animate={{ rotate: [0, -18, 18, -14, 14, -8, 8, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
            style={{ display: 'flex' }}
          >
            <PhoneAccept />
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  )
}
