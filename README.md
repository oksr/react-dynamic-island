# Dynamic Island

A React implementation of Apple's Dynamic Island — an animated pill that morphs between activities using spring physics and squircle clip paths.

```bash
bun install && bun run dev
```

---

## Architecture

The island is split into three layers of responsibility:

```
┌──────────────────────────────────────────────────┐
│  App                                             │
│  └── <DynamicIsland.Root>    ← state + context  │
│       ├── <ActivityBehavior />  ← hover logic   │
│       └── <DynamicIsland.Shell>  ← animation    │
│            └── <DynamicIsland.Content>           │
│                 └── <DynamicIsland.Scene> × N    │
└──────────────────────────────────────────────────┘
```

| Layer | File | Responsibility |
|---|---|---|
| `Root` | `DynamicIsland.tsx` | State owner, context provider |
| `Shell` | `DynamicIsland.tsx` | Animates pill size/shape, magnetic + press physics |
| `Content` | `DynamicIsland.tsx` | Renders the active scene with enter/exit transitions |
| `Scene` | `DynamicIsland.tsx` | Declarative slot, renders when `match` is active |
| `ActivityBehavior` | `activities/*/useBehavior.ts` | Drives hover/timer state transitions |

**Shell is intentionally dumb** — it only follows `state`. All behavior (when to expand, when to auto-minimize) lives in activity-level hooks. Shell never needs to be modified for new activities.

---

## File structure

```
src/island/
├── index.ts                     ← public entry point
├── DynamicIsland.tsx            ← Root · Shell · Content · Scene
├── context.ts                   ← context shape + useDynamicIsland hook
├── presets.ts                   ← IslandState union + dimension presets
├── physics.ts                   ← shared spring constants
├── useReducedMotion.ts          ← prefers-reduced-motion hook
├── Squircle.tsx                 ← SVG clip path definitions (one per state)
├── content/
│   └── Idle.tsx                 ← idle state content (not activity-specific)
└── activities/
    └── call/                    ← self-contained activity
        ├── index.ts             ← public exports for this activity
        ├── states.ts            ← CallState type + dimension presets
        ├── useBehavior.ts       ← hover expand + auto-minimize logic
        ├── OnCall.tsx
        ├── IncomingCall.tsx
        └── Equalizer.tsx
```

---

## Compound component API

Import everything from `'./island'`:

```tsx
import { DynamicIsland, useDynamicIsland } from './island'
import type { IslandState } from './island'
```

### `<DynamicIsland.Root>`

Context provider and state owner. Supports controlled and uncontrolled usage.

```tsx
// Controlled
<DynamicIsland.Root state={state} onStateChange={setState}>

// Uncontrolled
<DynamicIsland.Root defaultState="idle">
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `IslandState` | — | Controlled state value |
| `defaultState` | `IslandState` | `'idle'` | Initial state (uncontrolled) |
| `onStateChange` | `(s: IslandState) => void` | — | Called on every transition |

### `<DynamicIsland.Shell>`

No props. Reads `state` from context and animates the pill. Writes `hovered` to context when the pointer enters or leaves — activity behavior hooks react to this.

### `<DynamicIsland.Content>`

No props. Wraps children in `AnimatePresence mode="wait"`. Direct children must be `Scene` elements.

### `<DynamicIsland.Scene match={...}>`

Renders its children when the current state matches `match`. Multiple states can share one scene.

```tsx
<DynamicIsland.Scene match="idle">
  <Idle />
</DynamicIsland.Scene>

<DynamicIsland.Scene match={['active', 'expanded']}>
  <OnCall />
</DynamicIsland.Scene>
```

| Prop | Type | Description |
|---|---|---|
| `match` | `IslandState \| IslandState[]` | State(s) that activate this scene |

### `useDynamicIsland()`

Must be called inside `<DynamicIsland.Root>`.

```ts
const { state, setState, hovered } = useDynamicIsland()
```

| Value | Type | Description |
|---|---|---|
| `state` | `IslandState` | Current island state |
| `setState` | `(s: IslandState) => void` | Trigger a state transition |
| `hovered` | `boolean` | Whether the Shell is currently hovered |

---

## Adding a new activity

> Example: adding a music player with states `music` (pill) and `musicExpanded` (full player).

### 1. Create the activity folder

```
src/island/activities/music/
├── index.ts
├── states.ts
├── useBehavior.ts        ← optional, only if hover/timer logic is needed
└── MusicPlayer.tsx
```

### 2. Define states and presets — `states.ts`

```ts
import type { IslandPreset } from '../../presets'

export type MusicState = 'music' | 'musicExpanded'

export const MUSIC_PRESETS: Record<MusicState, IslandPreset> = {
  music:         { width: 260, height: 44,  borderRadius: 22 },
  musicExpanded: { width: 371, height: 120, borderRadius: 44 },
}
```

### 3. Register in `presets.ts` — two lines

```ts
// Add the import
import type { MusicState } from './activities/music/states'
import { MUSIC_PRESETS } from './activities/music/states'

// Extend the union
export type IslandState = 'idle' | CallState | MusicState

// Spread presets
export const PRESETS = {
  idle: { ... },
  ...CALL_PRESETS,
  ...MUSIC_PRESETS,   // ← add this
}

// Add to ALL_STATES (used by DemoControls + Squircle)
export const ALL_STATES: IslandState[] = [
  'idle', 'incoming', 'active', 'expanded',
  'music', 'musicExpanded',
]
```

### 4. Optionally define behavior — `useBehavior.ts`

Only needed if the activity reacts to hover or needs timers.

```ts
import { useEffect } from 'react'
import { useDynamicIsland } from '../../context'

export function useMusicBehavior() {
  const { state, setState, hovered } = useDynamicIsland()

  useEffect(() => {
    if (state === 'music' && hovered) setState('musicExpanded')
  }, [state, hovered, setState])

  useEffect(() => {
    if (state !== 'musicExpanded' || hovered) return
    const id = setTimeout(() => setState('music'), 1500)
    return () => clearTimeout(id)
  }, [state, hovered, setState])
}
```

### 5. Wire up in `App.tsx`

```tsx
import { MusicPlayer, useMusicBehavior } from './island/activities/music'

// Behavior component mounts inside Root so it can read context
function MusicBehavior() {
  useMusicBehavior()
  return null
}

// Inside Root:
<MusicBehavior />

// Inside Content:
<DynamicIsland.Scene match={['music', 'musicExpanded']}>
  <MusicPlayer />
</DynamicIsland.Scene>
```

---

## State machine — call flow

```
         ┌─[decline]──────────────────────────────────┐
         │                                            ▼
idle ──[📞]──► incoming ──[accept]──► expanded ◄──[hover]── active
                                          │                     ▲
                                          └──[no hover 800ms]───┘
                                          │
                                          └──[hang up]──► idle
```

---

## Design decisions

**Why is behavior outside Shell?**
Shell is a generic container reusable by any activity. Putting call-specific logic (hover expand, auto-minimize) in Shell would require every new activity to modify it. Instead, each activity renders a behavior component inside `Root` — mounted only when needed.

**Why does `Scene` return null?**
`Scene` is a declarative API marker. `Content` inspects Scene children via `React.Children`, finds the one whose `match` includes the current state, and renders its `children` directly inside `AnimatePresence`. Scene's own render function is never called.

**Why is `hovered` in context instead of an `onHover` callback on Shell?**
A callback would push state decisions into Shell. Exposing `hovered` as read-only context lets behavior hooks react to it with `useEffect`, keeping each layer's responsibility clear.

**Why squircle clip paths?**
CSS `border-radius` during spring animation can show corner artifacts mid-transition. The squircle SVG `clip-path` approach sets `clipPath: 'none'` during animation and snaps to the finished shape on `onAnimationComplete`, giving clean corners at rest.

**Why spring physics instead of CSS transitions?**
Springs are parameterized by stiffness and damping rather than duration, making them feel physically grounded and responsive to interruptions. Constants live in `physics.ts` so all animations share the same feel.
