import { useDynamicIsland } from '../island/context'

test('useDynamicIsland return value does not include setHovered', () => {
  // Type-level verification: ReturnType should not have setHovered
  type PublicAPI = ReturnType<typeof useDynamicIsland>
  type HasSetHovered = 'setHovered' extends keyof PublicAPI ? true : false
  const check: HasSetHovered = false as HasSetHovered
  expect(check).toBe(false)
})
