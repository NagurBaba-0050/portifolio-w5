'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Magnetic } from '@/components/motion-primitives'
import { ProfilePhoto } from '@/components/profile-photo'
import { person } from '@/lib/data'

const Oscilloscope = dynamic(() => import('./oscilloscope'), { ssr: false })

function Typewriter({ words }: { words: string[] }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[index]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const delay = done ? 1600 : empty ? 300 : deleting ? 35 : 70
    const t = setTimeout(() => {
      if (done) return setDeleting(true)
      if (empty) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
        return
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words, reduce])

  return (
    <span className="text-primary">
      {text}
      <span className="caret" aria-hidden="true">|</span>
    </span>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 1.5 + delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, var(--glow) 0%, transparent 65%)' }}
        animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-80 md:h-72">
        <Oscilloscope />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:justify-between">
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center md:items-start md:text-left">
          <motion.p {...fade(0)} className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            <span className="led size-2 rounded-full bg-accent" aria-hidden="true" />
            {person.status}
          </motion.p>

          <motion.h1 {...fade(0.1)} className="text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            {person.name}
          </motion.h1>

          <motion.p {...fade(0.2)} className="font-mono text-base md:text-lg" aria-live="polite">
            <span className="text-muted-foreground">{'> '}</span>
            <Typewriter words={person.roles} />
          </motion.p>

          <motion.p {...fade(0.3)} className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
            {person.tagline} {person.role} at {person.university}, building embedded systems, IoT and robotics projects.
          </motion.p>

          <motion.div {...fade(0.4)} className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Magnetic>
              <a
                href="#projects"
                className="group flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_var(--glow)] transition-transform"
              >
                View Projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={person.resume}
                download
                className="flex items-center gap-2 rounded-xl border border-primary/40 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Download className="size-4" />
                Download Resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
                <Mail className="size-4" />
                Contact
              </a>
            </Magnetic>
          </motion.div>

          <motion.div {...fade(0.5)} className="flex items-center gap-2">
            <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary">
              <GithubIcon className="size-5" />
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary">
              <LinkedinIcon className="size-5" />
            </a>
            <a href={`mailto:${person.email}`} aria-label="Send email" className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-primary">
              <Mail className="size-5" />
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6, duration: 0.8 }}>
          <ProfilePhoto />
        </motion.div>
      </div>
    </section>
  )
}
