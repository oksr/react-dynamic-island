import type { IslandPreset } from '../../presets'

export type CallState = 'callIncoming' | 'callActive' | 'callExpanded'

export const CALL_PRESETS: Record<CallState, IslandPreset> = {
  callIncoming: { width: 371, height: 90,  borderRadius: 44 },
  callActive:   { width: 260, height: 44,  borderRadius: 22 },
  callExpanded: { width: 371, height: 148, borderRadius: 44 },
}
