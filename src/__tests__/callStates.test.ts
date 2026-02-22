import { CALL_PRESETS } from '../island/activities/call/states'

test('CALL_PRESETS uses namespaced keys', () => {
  expect(CALL_PRESETS).toHaveProperty('callIncoming')
  expect(CALL_PRESETS).toHaveProperty('callActive')
  expect(CALL_PRESETS).toHaveProperty('callExpanded')
  expect(CALL_PRESETS).not.toHaveProperty('incoming')
  expect(CALL_PRESETS).not.toHaveProperty('active')
  expect(CALL_PRESETS).not.toHaveProperty('expanded')
})
