import { renderHook, act } from '@testing-library/react'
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
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  test('expands to callExpanded when hovering callActive', () => {
    const { setState } = setup('callActive', true)
    renderHook(() => useCallBehavior())
    expect(setState).toHaveBeenCalledWith('callExpanded')
  })

  test('auto-minimizes to callActive 800ms after un-hovering callExpanded', () => {
    const { setState } = setup('callExpanded', false)
    renderHook(() => useCallBehavior())
    expect(setState).not.toHaveBeenCalled()
    act(() => { vi.advanceTimersByTime(800) })
    expect(setState).toHaveBeenCalledWith('callActive')
  })

  test('cancels auto-minimize if user re-hovers before 800ms', () => {
    const setState = vi.fn()
    // Start un-hovered in callExpanded
    vi.mocked(useDynamicIsland).mockReturnValue({ state: 'callExpanded', setState, hovered: false, setHovered: vi.fn() } as any)
    const { rerender } = renderHook(() => useCallBehavior())
    act(() => { vi.advanceTimersByTime(400) })
    // Re-hover before 800ms
    vi.mocked(useDynamicIsland).mockReturnValue({ state: 'callExpanded', setState, hovered: true, setHovered: vi.fn() } as any)
    rerender()
    act(() => { vi.advanceTimersByTime(800) })
    // Should NOT have called setState('callActive')
    expect(setState).not.toHaveBeenCalledWith('callActive')
  })
})
