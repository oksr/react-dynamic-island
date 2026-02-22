import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useWillChange, useMotionValue, useSpring, useTransform } from 'motion/react'
import { DynamicIslandContext, DynamicIslandInternalContext, useDynamicIsland, useDynamicIslandInternal } from './context'
import { getPreset, type IslandState } from './presets'
import { SPRING_STIFFNESS, SPRING_DAMPING } from './physics'
import { useReducedMotion } from './useReducedMotion'
import Squircle from './Squircle'

// --- Root ---

interface RootProps {
  /** Controlled state. Omit to use uncontrolled mode with `defaultState`. */
  state?: IslandState
  /** Initial state in uncontrolled mode. Defaults to `'idle'`. */
  defaultState?: IslandState
  /** Called whenever state changes, whether triggered internally or externally. */
  onStateChange?: (state: IslandState) => void
  children: React.ReactNode
}

function Root({ state: controlledState, defaultState = 'idle', onStateChange, children }: RootProps) {
  const [internalState, setInternalState] = useState<IslandState>(defaultState)
  const [hovered, setHovered] = useState(false)
  const isControlled = controlledState !== undefined
  const state = isControlled ? controlledState! : internalState

  function setState(s: IslandState) {
    if (!isControlled) setInternalState(s)
    onStateChange?.(s)
  }

  return (
    <DynamicIslandContext.Provider value={{ state, setState, hovered }}>
      <DynamicIslandInternalContext.Provider value={{ setHovered }}>
        {children}
      </DynamicIslandInternalContext.Provider>
    </DynamicIslandContext.Provider>
  )
}

// --- Shell ---
/**
 * Pure visual container: animates the pill between size/shape presets and
 * applies magnetic + press physics in the idle state.
 *
 * Shell writes `hovered` into context so activity behavior hooks can react to
 * pointer events without Shell knowing anything about specific activities.
 * Never add activity-specific logic here — put it in a useBehavior hook instead.
 *
 * @example
 * function CallBehavior() { useCallBehavior(); return null }
 *
 * <DynamicIsland.Root>
 *   <CallBehavior />
 *   <DynamicIsland.Shell>...</DynamicIsland.Shell>
 * </DynamicIsland.Root>
 */
function Shell({ children }: { children: React.ReactNode }) {
  const { state } = useDynamicIsland()
  const { setHovered } = useDynamicIslandInternal()
  const reducedMotion = useReducedMotion()
  const willChange = useWillChange()
  const [clipPath, setClipPath] = useState<string>('none')
  const containerRef = useRef<HTMLDivElement>(null)
  const isIdle = state === 'idle'

  // Accessibility: announce state changes to screen readers
  const [announcement, setAnnouncement] = useState('')
  useEffect(() => {
    const messages: Record<string, string> = {
      callIncoming: 'Incoming call',
      callActive:   'Call connected',
      callExpanded: 'Call controls expanded',
      idle:         '',
    }
    setAnnouncement(messages[state] ?? '')
  }, [state])

  // Magnetic stretch (idle only)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 100, damping: 16 })
  const springY = useSpring(rawY, { stiffness: 100, damping: 16 })
  const magScaleX = useTransform(springX, [-75, 75], [0.96, 1.05])
  const magScaleY = useTransform(springY, [-22, 22], [0.88, 1.14])

  // Press spring (idle only)
  const pressMV = useMotionValue(1)
  const pressSpring = useSpring(pressMV, { stiffness: 700, damping: 30, mass: 1.5 })

  // Reset physics when leaving idle
  useEffect(() => {
    if (!isIdle) {
      rawX.set(0)
      rawY.set(0)
      pressMV.set(1)
    }
  }, [isIdle, rawX, rawY, pressMV])

  // Apply target squircle immediately on state change.
  // Prevents the blank-frame where clip was 'none' before animation starts.
  // During growing transitions: no premature clipping (shell grows into the larger clip).
  // During shrinking transitions: clips to smaller size at start (acceptable trade-off).
  useEffect(() => {
    setClipPath(`url(#squircle-${state})`)
  }, [state])

  const preset = getPreset(state)

  const handleMouseEnter = () => {
    setHovered(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawX.set(0)
    rawY.set(0)
    pressMV.set(1)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isIdle || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    rawX.set(e.clientX - (rect.left + rect.width / 2))
    rawY.set(e.clientY - (rect.top + rect.height / 2))
  }

  const handleMouseDown = () => {
    if (!isIdle) return
    pressMV.set(0.90)
  }

  const handleMouseUp = () => {
    if (!isIdle) return
    pressMV.set(1)
  }

  const handleTouchStart = (_e: React.TouchEvent<HTMLDivElement>) => {
    setHovered(true)
    if (isIdle) pressMV.set(0.90)
  }

  const handleTouchEnd = () => {
    setHovered(false)
    pressMV.set(1)
    rawX.set(0)
    rawY.set(0)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isIdle || !containerRef.current) return
    const touch = e.touches[0]
    const rect = containerRef.current.getBoundingClientRect()
    rawX.set(touch.clientX - (rect.left + rect.width / 2))
    rawY.set(touch.clientY - (rect.top + rect.height / 2))
  }

  const transition = reducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: SPRING_STIFFNESS, damping: SPRING_DAMPING }

  return (
    <>
      <Squircle />
      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0,0,0,0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {announcement}
      </span>
      <motion.div
        ref={containerRef}
        layout
        role="region"
        aria-label="Dynamic Island"
        style={{
          position: 'fixed',
          top: 16,
          left: 0,
          right: 0,
          marginInline: 'auto',
          overflow: 'hidden',
          clipPath,
          zIndex: 'var(--z-island, 400)',
        }}
        animate={{
          width: preset.width,
          height: preset.height,
          borderRadius: preset.borderRadius,
        }}
        transition={transition}
        onAnimationComplete={() => setClipPath(`url(#squircle-${state})`)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
      >
        <motion.div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 'inherit',
            backgroundColor: '#000',
            overflow: 'hidden',
            cursor: isIdle ? 'pointer' : 'default',
            willChange,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            scaleX: isIdle ? magScaleX : 1,
            scaleY: isIdle ? magScaleY : 1,
            scale: isIdle ? pressSpring : 1,
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </>
  )
}

// --- Content ---

interface SceneProps {
  /** State(s) that activate this scene. Accepts a single state or an array. */
  match: IslandState | IslandState[]
  children: React.ReactNode
}

/**
 * Wraps all Scene children in AnimatePresence. Only one scene is visible at a
 * time — when the active scene changes, the old one exits before the new one enters.
 *
 * Internally uses React.Children to find the matching Scene and renders its
 * children directly (Scene itself is never rendered — it's a data container).
 */
function Content({ children }: { children: React.ReactNode }) {
  const { state } = useDynamicIsland()

  let activeContent: React.ReactNode = null
  let activeKey = state as string

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    const { match, children: sceneChildren } = child.props as SceneProps
    const matched = Array.isArray(match) ? match.includes(state) : match === state
    if (matched) {
      activeContent = sceneChildren
      activeKey = Array.isArray(match) ? match[0] : match
    }
  })

  return (
    <AnimatePresence mode="wait">
      <React.Fragment key={activeKey}>
        {activeContent}
      </React.Fragment>
    </AnimatePresence>
  )
}

// --- Scene ---
/**
 * Declarative slot component. Renders its children when the current island
 * state matches `match`.
 *
 * Scene itself is never rendered — Content reads its props via React.Children
 * and renders the matching scene's children inside AnimatePresence.
 *
 * @example
 * <DynamicIsland.Scene match={['active', 'expanded']}>
 *   <OnCall />
 * </DynamicIsland.Scene>
 */
function Scene(_props: SceneProps) {
  return null
}

// --- Exports ---

export const DynamicIsland = { Root, Shell, Content, Scene }
export { useDynamicIsland } from './context'
