import { useState, useEffect, useRef } from 'react'
import { DynamicIsland } from './island'
import type { IslandState } from './island'
import Idle from './island/content/Idle'
import { OnCall, IncomingCall, useCallBehavior } from './island/activities/call'
import { AnimatePresence } from 'motion/react'
import DemoControls from './demo/DemoControls'
import AmbientGlow from './demo/AmbientGlow'
import ThemeToggle from './demo/ThemeToggle'

function CallBehavior() {
  useCallBehavior()
  return null
}

const DEMO_CALLER = {
  name: 'Grace Burgess',
  avatar: 'https://i.pravatar.cc/150?img=20',
}

export default function App() {
  const [state, setState] = useState<IslandState>('idle')
  const [callStartTime, setCallStartTime] = useState<number | null>(null)
  const prevStateRef = useRef<IslandState>('idle')

  // Derive timer from state — starts when entering call UI, clears on exit
  useEffect(() => {
    if (state === 'callActive' || state === 'callExpanded') {
      setCallStartTime(prev => prev ?? Date.now())
    } else {
      setCallStartTime(null)
    }
  }, [state])

  function handleAcceptCall() {
    prevStateRef.current = state
    setState('callExpanded')
  }

  function handleHangup() {
    prevStateRef.current = state
    setState('idle')
  }

  function handleSetState(s: IslandState) {
    prevStateRef.current = state
    setState(s)
  }

  return (
    <DynamicIsland.Root state={state} onStateChange={(s) => { prevStateRef.current = state; setState(s) }}>
      <CallBehavior />

      <DynamicIsland.Shell>
        <DynamicIsland.Content>

          <DynamicIsland.Scene match="idle">
            <Idle />
          </DynamicIsland.Scene>

          <DynamicIsland.Scene match={['callIncoming', 'callActive', 'callExpanded']}>
            <AnimatePresence mode="wait">
              {state === 'callIncoming' ? (
                <IncomingCall
                  key="incoming"
                  callerName={DEMO_CALLER.name}
                  callerAvatar={DEMO_CALLER.avatar}
                  onAccept={handleAcceptCall}
                  onDecline={() => handleSetState('idle')}
                  isReturning={prevStateRef.current === 'callExpanded' || prevStateRef.current === 'callActive'}
                />
              ) : (
                <OnCall
                  key="oncall"
                  callerName={DEMO_CALLER.name}
                  callerAvatar={DEMO_CALLER.avatar}
                  callStart={callStartTime}
                  onHangup={handleHangup}
                />
              )}
            </AnimatePresence>
          </DynamicIsland.Scene>

        </DynamicIsland.Content>
      </DynamicIsland.Shell>

      <AmbientGlow />

      <ThemeToggle />

      <div style={{
        position: 'fixed',
        bottom: 112,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
      }}>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--control-muted-fg)', whiteSpace: 'nowrap', letterSpacing: '0.02em' }}>
          Dynamic Island crafted in React
        </p>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <a
            href="https://github.com/oksr"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--control-muted-fg)', textDecoration: 'none', opacity: 0.6, whiteSpace: 'nowrap' }}
          >
            @oksr
          </a>
          <span style={{ fontSize: 12, color: 'var(--control-muted-fg)', opacity: 0.3 }}>·</span>
          <a
            href="https://github.com/oksr/dynamic-island-react"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, color: 'var(--control-muted-fg)', textDecoration: 'none', opacity: 0.6, whiteSpace: 'nowrap' }}
          >
            GitHub
          </a>
        </div>
      </div>

      <DemoControls />
    </DynamicIsland.Root>
  )
}
