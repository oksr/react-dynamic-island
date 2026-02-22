import type { IslandPreset } from '../../presets'

export type CallState = 'incoming' | 'active' | 'expanded'

export const CALL_PRESETS: Record<CallState, IslandPreset> = {
  incoming: { width: 371, height: 90,  borderRadius: 44 },
  active:   { width: 260, height: 44,  borderRadius: 22 },
  expanded: { width: 371, height: 148, borderRadius: 44 },
}
