'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useId, useRef } from 'react'

/** Decorative PCB trace between sections: draws itself on scroll, electrons travel along it. */
export function CircuitTrace({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const id = useId().replace(/:/g, '')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const d = 'M0 40 H340 L380 80 H620 L660 40 H1000'

  return (
    <div ref={ref} aria-hidden="true" className="mx-auto w-full max-w-6xl px-6" style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <svg viewBox="0 0 1000 120" className="h-16 w-full md:h-24" fill="none" preserveAspectRatio="none">
        <path d={d} stroke="var(--border)" strokeWidth="2" />
        <motion.path id={`trace-${id}`} d={d} stroke="var(--primary)" strokeWidth="2" style={{ pathLength }} />
        {[340, 620].map((cx, i) => (
          <circle key={cx} cx={cx + (i === 0 ? 40 : 0)} cy={80} r="5" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />
        ))}
        {!reduce
          ? [0, 1.4].map((begin) => (
              <circle key={begin} r="3" fill="var(--accent)">
                <animateMotion dur="2.8s" begin={`${begin}s`} repeatCount="indefinite">
                  <mpath href={`#trace-${id}`} />
                </animateMotion>
              </circle>
            ))
          : null}
      </svg>
    </div>
  )
}
