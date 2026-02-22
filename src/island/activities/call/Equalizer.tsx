import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

const BASE_HEIGHTS = [40, 60, 90, 100, 90, 60]

function randomVariant(base: number) {
  return base * (0.4 + Math.random() * 0.6)
}

export default function Equalizer({ color = '#fff' }: { color?: string }) {
  const [heights, setHeights] = useState(BASE_HEIGHTS.map((b) => randomVariant(b)))

  useEffect(() => {
    const interval = setInterval(() => {
      setHeights(BASE_HEIGHTS.map((b) => randomVariant(b)))
    }, 300)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 18 }}>
      {heights.map((h, i) => (
        <motion.div
          key={i}
          animate={{ height: h * 0.18 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{ width: 3, backgroundColor: color, borderRadius: 2, minHeight: 2 }}
        />
      ))}
    </div>
  )
}
