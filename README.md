# Dynamic Island

A React implementation of Apple's Dynamic Island — an animated pill that morphs between activities using spring physics and squircle clip paths.

[Live Demo →](https://your-demo-url.com)

<div align="center">
  <video src="https://github.com/user-attachments/assets/b808df3c-0d71-44b4-95fe-6be237172208" autoplay loop muted playsinline width="600">
    <img src="https://github.com/oksr/react-dynamic-island/raw/main/public/island-demo.gif" width="600" alt="Demo of Dynamic Island in action" />
  </video>
</div>


> **Work in progress.** This is a personal exploration, not a production-ready library. Expect rough edges.

---

## Usage

```bash
npm install github:ofekseroussi/dynamic-island
```

---

## Getting Started

```bash
bun install && bun run dev
```

---

## Architecture

The island is split into three layers:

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

Shell is intentionally dumb — it only follows `state`. All behavior lives in activity-level hooks.

---

## API

```tsx
import { DynamicIsland, useDynamicIsland } from './island'
import type { IslandState } from './island'
```

### `<DynamicIsland.Root>`

State owner and context provider. Supports controlled and uncontrolled usage.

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

No props. Animates the pill. Writes `hovered` to context.

### `<DynamicIsland.Content>`

No props. Wraps children in `AnimatePresence`. Direct children must be `Scene` elements.

### `<DynamicIsland.Scene match={...}>`

Renders children when the current state matches `match`.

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

```ts
const { state, setState, hovered } = useDynamicIsland()
```

| Value | Type | Description |
|---|---|---|
| `state` | `IslandState` | Current island state |
| `setState` | `(s: IslandState) => void` | Trigger a state transition |
| `hovered` | `boolean` | Whether the Shell is currently hovered |

---

## Adding a New Activity

1. Create `src/island/activities/<name>/` with `states.ts`, `useBehavior.ts` (optional), and your component
2. Register states and presets in `presets.ts`
3. Mount a behavior component inside `<DynamicIsland.Root>`
4. Add a `<DynamicIsland.Scene>` inside `<DynamicIsland.Content>`

See the `call` activity as a reference implementation.

---

## Design Decisions

**Spring physics over CSS transitions**
Springs are parameterized by stiffness and damping rather than duration — they feel physically grounded and respond naturally to interruptions. All constants live in `physics.ts` so every animation shares the same feel.

**Squircle clip paths over `border-radius`**
CSS `border-radius` during spring animation can show corner artifacts mid-transition. SVG clip paths snap to the finished shape on `onAnimationComplete`, giving clean corners at rest — exactly how the real Dynamic Island behaves.

**Behavior outside Shell**
Shell is a generic, activity-agnostic container. Call-specific logic (hover expand, auto-minimize) lives in a behavior hook mounted inside `Root` — only when that activity is active. New activities never need to touch Shell.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).
