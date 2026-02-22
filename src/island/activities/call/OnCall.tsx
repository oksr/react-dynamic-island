import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useDynamicIsland } from '../../context'
import Equalizer from './Equalizer'
import { contentVariants } from '../../animations'

const btnSpring = { type: 'spring' as const, stiffness: 500, damping: 22 }

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#4ade80" style={{ flexShrink: 0 }}>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  )
}

function SpeakerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
      <path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06C18.01 19.86 21 16.28 21 12s-2.99-7.86-7-8.77z" />
    </svg>
  )
}

function VideoOffIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M21 6.5l-4 4V7c0-.55-.45-1-1-1H9.82L21 17.18V6.5zM3.27 2L2 3.27 4.73 6H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.21 0 .39-.08.54-.18L19.73 21 21 19.73 3.27 2z" />
    </svg>
  )
}

function MicIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#000">
      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5z" />
      <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
    </svg>
  )
}

function MoreIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </svg>
  )
}

function PhoneHangup() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="8" strokeLinecap="round" strokeWidth="2.5" />
      <line x1="12" y1="12" x2="12" y2="16" strokeLinecap="round" />
    </svg>
  )
}

function useCallTimer(callStartTime: number | null) {
  const [seconds, setSeconds] = useState(() =>
    callStartTime ? Math.floor((Date.now() - callStartTime) / 1000) : 0
  )
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(callStartTime ? Math.floor((Date.now() - callStartTime) / 1000) : 0)
    }, 1000)
    return () => clearInterval(interval)
  }, [callStartTime])
  return seconds
}

function formatTime(seconds: number) {
  const mm = Math.floor(seconds / 60)
  const ss = String(seconds % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

const digitSpring = { type: 'spring' as const, stiffness: 260, damping: 20, mass: 1.2 }

function AnimatedDigit({ value }: { value: string }) {
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', position: 'relative', height: '1em', width: value === ':' ? undefined : '0.6em' }}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={digitSpring}
          style={{ display: 'inline-block', position: value === ':' ? 'relative' : 'absolute', left: 0 }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function AnimatedTime({ seconds, style }: { seconds: number; style?: React.CSSProperties }) {
  const str = formatTime(seconds)
  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', display: 'inline-flex', alignItems: 'center', marginBottom: '3px', ...style }}>
      {str.split('').map((ch, i) => (
        <AnimatedDigit key={i} value={ch} />
      ))}
    </span>
  )
}

const circleBtn: React.CSSProperties = {
  width: 52,
  height: 52,
  borderRadius: '50%',
  backgroundColor: '#2c2c2e',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
}

interface OnCallProps {
  callerName: string
  callerAvatar: string
  callStart: number | null
  onHangup: () => void
}

export default function OnCall({ callerName, callerAvatar, callStart, onHangup }: OnCallProps) {
  const { state } = useDynamicIsland()
  const seconds = useCallTimer(callStart)
  const isMinimized = state === 'callActive'
  const firstBtnRef = useRef<HTMLButtonElement>(null)
  const isFirstMountRef = useRef(true)

  useEffect(() => {
    isFirstMountRef.current = false
  }, [])

  // Move focus to the Info button when expanding so keyboard/AT users land somewhere useful
  useEffect(() => {
    if (state === 'callExpanded' && firstBtnRef.current) {
      firstBtnRef.current.focus()
    }
  }, [state])

  return (
    <AnimatePresence mode="wait">
      {isMinimized ? (
        <motion.div
          key="minimized"
          variants={contentVariants}
          initial={isFirstMountRef.current ? false : 'hidden'}
          animate="visible"
          exit="exit"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0 14px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PhoneIcon />
            <AnimatedTime seconds={seconds} style={{ fontSize: 15, fontWeight: 600, color: '#4ade80' }} />
          </div>
          <Equalizer color="#4ade80" />
        </motion.div>
      ) : (
    <motion.div
          key="expanded"
          variants={contentVariants}
          initial={false}
          animate="visible"
          exit="exit"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
            padding: '14px 16px 14px',
            boxSizing: 'border-box',
          }}
        >
          {/* Top row: avatar + name/timer + info */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Avatar + name — outside any fading wrapper so layoutId hand-off is clean */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <motion.img
                layoutId="avatar"
                layout="position"
                src={callerAvatar}
                alt={callerName}
                style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <motion.span layoutId="caller-name" layout="position" style={{ fontSize: 16, fontWeight: 600, color: '#fff', lineHeight: 1 }}>{callerName}</motion.span>
                <motion.div variants={contentVariants} initial="hidden" animate="visible" exit="exit">
                  <AnimatedTime seconds={seconds} style={{ fontSize: 13, color: '#4ade80', lineHeight: 1 }} />
                </motion.div>
              </div>
            </div>
            <motion.button
              ref={firstBtnRef}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.88 }}
              transition={btnSpring}
              style={{ ...circleBtn, backgroundColor: 'transparent' }}
              aria-label="Info"
            >
              <InfoIcon />
            </motion.button>
          </div>

          {/* Bottom row: 5 action buttons */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.88 }} transition={btnSpring} style={circleBtn} aria-label="Speaker">
              <SpeakerIcon />
            </motion.button>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.88 }} transition={btnSpring} style={circleBtn} aria-label="Video">
              <VideoOffIcon />
            </motion.button>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.88 }} transition={btnSpring} style={{ ...circleBtn, backgroundColor: '#fff' }} aria-label="Mute">
              <MicIcon />
            </motion.button>
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.88 }} transition={btnSpring} style={circleBtn} aria-label="More">
              <MoreIcon />
            </motion.button>
            <motion.button
              onClick={onHangup}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.88 }}
              transition={btnSpring}
              style={{ ...circleBtn, backgroundColor: '#ff3b30' }}
              aria-label="End call"
            >
              <PhoneHangup />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
