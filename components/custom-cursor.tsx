'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 350, damping: 30 })
  const ry = useSpring(y, { stiffness: 350, damping: 30 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as HTMLElement | null
      setHovering(!!el?.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]'))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="cursor-custom pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute -ml-1 -mt-1 size-2 rounded-full bg-primary"
        style={{ x, y }}
      />
      <motion.div
        className="absolute rounded-full border border-primary/60"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 44 : 28, height: hovering ? 44 : 28, opacity: hovering ? 1 : 0.6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      />
    </div>
  )
}
