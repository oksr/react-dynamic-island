import { createContext, useContext } from 'react'
import type { IslandState } from './presets'

export interface DynamicIslandContextValue {
  /** Current island state. */
  state: IslandState
  /** Trigger a state transition. */
  setState: (state: IslandState) => void
  /** True while the Shell is hovered. Read this in useBehavior hooks to drive hover-based transitions. */
  hovered: boolean
  /** @internal — called only by Shell to sync pointer events into context. */
  setHovered: (hovered: boolean) => void
}

export const DynamicIslandContext = createContext<DynamicIslandContextValue | null>(null)

export function useDynamicIsland() {
  const ctx = useContext(DynamicIslandContext)
  if (!ctx) throw new Error('useDynamicIsland must be used within DynamicIsland.Root')
  return ctx
}
