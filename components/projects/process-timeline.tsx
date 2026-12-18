'use client'

import { motion } from 'framer-motion'
import type { Project } from '@/lib/data'

export function ProcessTimeline({ steps }: { steps: NonNullable<Project['process']> }) {
  return (
    <ol className="relative flex flex-col gap-5 border-l border-border pl-6">
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="relative flex flex-col gap-1"
        >
          <span aria-hidden="true" className="absolute -left-[31px] top-1 flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background">
            <span className="size-1.5 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-xs text-primary">Step {i + 1}</span>
          <span className="font-medium">{s.title}</span>
          <span className="text-sm leading-relaxed text-muted-foreground">{s.detail}</span>
        </motion.li>
      ))}
    </ol>
  )
}
