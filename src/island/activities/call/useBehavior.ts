import { useEffect } from 'react'
import { useDynamicIsland } from '../../context'

/**
 * Defines the call activity's hover behavior.
 *
 * - Hovering the `callActive` pill expands it to `callExpanded`.
 * - Leaving the `callExpanded` panel auto-minimizes back to `callActive` after 800ms.
 *
 * Render this as a null component inside DynamicIsland.Root so it has context
 * access and is mounted only while the call flow is relevant:
 *
 * @example
 * function CallBehavior() { useCallBehavior(); return null }
 * <DynamicIsland.Root><CallBehavior />...</DynamicIsland.Root>
 */
export function useCallBehavior() {
  const { state, setState, hovered } = useDynamicIsland()

  // Expand pill on hover
  useEffect(() => {
    if (state === 'callActive' && hovered) setState('callExpanded')
  }, [state, hovered, setState])

  // Auto-minimize: leaving callExpanded collapses back to callActive after 800ms
  useEffect(() => {
    if (state !== 'callExpanded' || hovered) return
    const id = setTimeout(() => setState('callActive'), 800)
    return () => clearTimeout(id)
  }, [state, hovered, setState])
}
