import type { CallState } from './activities/call/states'
import { CALL_PRESETS } from './activities/call/states'

export type { CallState }

export interface IslandPreset {
  width: number
  height: number
  borderRadius: number
}

export type IslandState = 'idle' | CallState

export const PRESETS: Record<IslandState, IslandPreset> = {
  idle: { width: 150, height: 44, borderRadius: 22 },
  ...CALL_PRESETS,
}

export const ALL_STATES: IslandState[] = ['idle', 'callIncoming', 'callExpanded', 'callActive']
