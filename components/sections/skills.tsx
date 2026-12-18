'use client'

import { motion } from 'framer-motion'
import { Code2, Cpu, AudioWaveform, Users, Wrench } from 'lucide-react'
import { RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { skillGroups, type SkillGroup } from '@/lib/data'
import { cn } from '@/lib/utils'

const icons: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  wrench: Wrench,
  cpu: Cpu,
  waves: AudioWaveform,
  users: Users,
}

function SignalBars({ level }: { level: number }) {
  return (
    <span className="flex items-end gap-0.5" role="img" aria-label={`Proficiency ${level} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.span
          key={n}
          className={cn('w-1 rounded-sm', n <= level ? 'bg-primary' : 'bg-border')}
          style={{ height: 4 + n * 3 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: n * 0.06, duration: 0.3 }}
        />
      ))}
    </span>
  )
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading
        index="02"
        label="Skills"
        title="The toolkit on my bench."
        description="Signal bars show self-assessed proficiency, from first prototype to confident daily use."
      />

      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon]
          const chipsOnly = group.items.every((i) => i.level === undefined)
          return (
            <RevealItem key={group.title} className={cn(chipsOnly && 'lg:col-span-2')}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass group flex h-full flex-col gap-5 rounded-2xl p-6 transition-shadow hover:shadow-[0_0_40px_var(--glow)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-primary/30 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>

                {chipsOnly ? (
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((s) => (
                      <li key={s.name} className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-sm transition-colors hover:border-primary/50 hover:text-primary">
                        {s.name}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {group.items.map((s) => (
                      <li key={s.name} className="flex items-center justify-between gap-4 text-sm">
                        <span>{s.name}</span>
                        {s.level ? <SignalBars level={s.level} /> : null}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </RevealItem>
          )
        })}
      </RevealGroup>
    </section>
  )
}
