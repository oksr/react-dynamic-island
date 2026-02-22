import { renderHook } from '@testing-library/react'
import { vi } from 'vitest'

// We test the behavior logic in isolation by mocking the context
vi.mock('../island/context', () => ({
  useDynamicIsland: vi.fn(),
}))

import { useDynamicIsland } from '../island/context'
import { useCallBehavior } from '../island/activities/call/useBehavior'

function setup(state: string, hovered: boolean) {
  const setState = vi.fn()
  vi.mocked(useDynamicIsland).mockReturnValue({ state, setState, hovered, setHovered: vi.fn() } as any)
  return { setState }
}

describe('useCallBehavior', () => {
  test('expands to callExpanded when hovering callActive', () => {
    const { setState } = setup('callActive', true)
    renderHook(() => useCallBehavior())
    expect(setState).toHaveBeenCalledWith('callExpanded')
  })

  test('does not auto-minimize when un-hovering callExpanded', () => {
    const { setState } = setup('callExpanded', false)
    renderHook(() => useCallBehavior())
    expect(setState).not.toHaveBeenCalled()
  })
})
