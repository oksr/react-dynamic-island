import { renderHook } from '@testing-library/react'
import { useReducedMotion } from '../island/useReducedMotion'

test('useReducedMotion returns false without crashing when window.matchMedia is unavailable', () => {
  const original = window.matchMedia
  // @ts-ignore
  delete window.matchMedia
  const { result } = renderHook(() => useReducedMotion())
  expect(result.current).toBe(false)
  window.matchMedia = original
})
