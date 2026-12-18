'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const lines = ['> POWER ON ............ OK', '> INIT GPIO ........... OK', '> LOAD SENSORS ........ OK', '> BOOT PORTFOLIO v1.0']

export function BootScreen() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), reduce ? 200 : 1500)
    return () => clearTimeout(t)
  }, [reduce])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="boot"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex w-72 flex-col gap-1.5 font-mono text-xs text-primary md:text-sm">
            {lines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.25, duration: 0.2 }}
              >
                {line}
                {i === lines.length - 1 ? <span className="caret">_</span> : null}
              </motion.p>
            ))}
            <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.3, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
