import { Briefcase } from 'lucide-react'
import { RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { experience } from '@/lib/data'

export function Experience() {
  return (
    <section id="experience" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading index="04" label="Experience" title="Leadership outside the lab." />
      <RevealGroup className="relative flex flex-col gap-6 border-l border-border pl-8 md:ml-4">
        {experience.map((e) => (
          <RevealItem key={e.role} className="relative">
            <span aria-hidden="true" className="absolute -left-[45px] top-5 flex size-6 items-center justify-center rounded-full border border-primary bg-background text-primary">
              <Briefcase className="size-3" />
            </span>
            <div className="glass flex flex-col gap-3 rounded-2xl p-6">
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-center">
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <span className="flex items-center gap-2 font-mono text-xs text-accent">
                  <span className="led size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {e.period}
                </span>
              </div>
              <p className="text-sm text-primary">{e.org}</p>
              <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">{'›'}</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
