import { registerActivityPresets } from '../../presets'
import { CALL_PRESETS } from './states'

// Register call activity presets when this module is imported
registerActivityPresets(CALL_PRESETS)

export { useCallBehavior } from './useBehavior'
export { CALL_PRESETS } from './states'
export type { CallState } from './states'
export { default as IncomingCall } from './IncomingCall'
export { default as OnCall } from './OnCall'
