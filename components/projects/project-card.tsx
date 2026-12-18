'use client'

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import type { Project } from '@/lib/data'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const reduce = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glow = useMotionTemplate`radial-gradient(400px circle at ${gx}% ${gy}%, var(--glow), transparent 60%)`

  return (
    <motion.article
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        gx.set(px * 100)
        gy.set(py * 100)
        if (!reduce) {
          ry.set((px - 0.5) * 8)
          rx.set((0.5 - py) * 8)
        }
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
      className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        <Image
          src={project.cover}
          alt={project.gallery[0]?.alt ?? project.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-md bg-background/85 px-2 py-1 font-mono text-[11px] text-primary backdrop-blur">{project.board}</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-xs text-muted-foreground">{project.meta}</p>
          <h3 className="text-xl font-semibold">
            <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:z-20 after:content-['']">
              {project.title}
            </button>
          </h3>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              {t}
            </li>
          ))}
          {project.tags.length > 4 ? <li className="px-1 py-0.5 font-mono text-[11px] text-muted-foreground">+{project.tags.length - 4}</li> : null}
        </ul>
        <span className="flex items-center gap-1 text-sm font-medium text-primary" aria-hidden="true">
          View details
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  )
}
