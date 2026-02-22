import { getSvgPath } from 'figma-squircle'
import { getAllStates, PRESETS } from './presets'

export default function Squircle() {
  const states = getAllStates()
  return (
    <svg
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      aria-hidden="true"
    >
      <defs>
        {states.map((state) => {
          const { width, height, borderRadius } = PRESETS[state]
          const d = getSvgPath({
            width,
            height,
            cornerRadius: borderRadius,
            cornerSmoothing: 0.6,
          })
          return (
            <clipPath
              key={state}
              id={`squircle-${state}`}
              clipPathUnits="userSpaceOnUse"
            >
              <path d={d} />
            </clipPath>
          )
        })}
      </defs>
    </svg>
  )
}
