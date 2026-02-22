import { registerActivityPresets, getPreset, getAllStates } from '../island/presets'

test('idle is always registered', () => {
  expect(getAllStates()).toContain('idle')
  expect(getPreset('idle')).toEqual({ width: 150, height: 44, borderRadius: 22 })
})

test('registerActivityPresets adds states to the registry', () => {
  registerActivityPresets({
    testState: { width: 300, height: 60, borderRadius: 30 },
  })
  expect(getAllStates()).toContain('testState')
  expect(getPreset('testState')).toEqual({ width: 300, height: 60, borderRadius: 30 })
})

test('getPreset falls back to idle for unknown state', () => {
  expect(getPreset('unknown')).toEqual(getPreset('idle'))
})
