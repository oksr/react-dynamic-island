export interface IslandPreset {
  width: number
  height: number
  borderRadius: number
}

// IslandState is an open string — the library supports user-defined activities.
// Use string literals in your own code for type safety: 'idle' | 'callActive' | ...
export type IslandState = string

const _registry: Record<string, IslandPreset> = {
  idle: { width: 150, height: 44, borderRadius: 22 },
}

/** Register dimension presets for a new activity. Call this in the activity's index.ts. */
export function registerActivityPresets(presets: Record<string, IslandPreset>): void {
  Object.assign(_registry, presets)
}

/** Get the preset for a given state, falling back to idle if not registered. */
export function getPreset(state: IslandState): IslandPreset {
  return _registry[state] ?? _registry.idle
}

/** All currently registered states, in registration order. */
export function getAllStates(): IslandState[] {
  return Object.keys(_registry)
}

// Direct reference to the registry — used by Squircle for SVG path generation
export const PRESETS = _registry
