import { useDynamicIsland } from '../island'
import { getAllStates } from '../island/presets'

const LABELS: Record<string, string> = {
  idle:         'Idle',
  callIncoming: 'Incoming',
  callExpanded: 'Expanded',
  callActive:   'Active',
}

export default function DemoControls() {
  const { state, setState } = useDynamicIsland()
  const states = getAllStates()

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 4,
        justifyContent: 'center',
        padding: '6px 8px',
        borderRadius: 999,
        background: 'var(--control-bg)',
        border: '1px solid var(--control-border)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        zIndex: 100,
      }}
    >
      {states.map((s) => (
        <button
          key={s}
          onClick={() => setState(s)}
          style={{
            padding: '7px 14px',
            borderRadius: 999,
            border: 'none',
            backgroundColor: state === s ? 'var(--control-active-bg)' : 'transparent',
            color: state === s ? 'var(--control-active-fg)' : 'var(--control-muted-fg)',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            minHeight: 34,
            whiteSpace: 'nowrap',
            transition: 'background-color 0.2s ease, color 0.2s ease',
            fontFamily: 'inherit',
            letterSpacing: '0.01em',
          }}
        >
          {LABELS[s] ?? s}
        </button>
      ))}
    </div>
  )
}
