import { createContext, useContext } from 'react'
import type { IslandState } from './presets'

// --- Public context (consumers) ---
export interface DynamicIslandContextValue {
  /** Current island state. */
  state: IslandState
  /** Trigger a state transition. */
  setState: (state: IslandState) => void
  /** True while the Shell is hovered. Read in useBehavior hooks. */
  hovered: boolean
}

export const DynamicIslandContext = createContext<DynamicIslandContextValue | null>(null)

export function useDynamicIsland() {
  const ctx = useContext(DynamicIslandContext)
  if (!ctx) throw new Error('useDynamicIsland must be used within DynamicIsland.Root')
  return ctx
}

// --- Internal context (Shell only) ---
interface DynamicIslandInternalContextValue {
  setHovered: (hovered: boolean) => void
}

export const DynamicIslandInternalContext = createContext<DynamicIslandInternalContextValue | null>(null)

export function useDynamicIslandInternal() {
  const ctx = useContext(DynamicIslandInternalContext)
  if (!ctx) throw new Error('useDynamicIslandInternal must be used within DynamicIsland.Root')
  return ctx
}
