import { MapPin, Users } from 'lucide-react'
import { RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { person, stats } from '@/lib/data'

export function About() {
  return (
    <section id="about" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading index="01" label="About" title="Electronics fundamentals, signals and code." />

      <div className="grid gap-6 md:grid-cols-5">
        <RevealGroup className="glass flex flex-col gap-5 rounded-2xl p-6 md:col-span-3 md:p-8">
          <RevealItem>
            <p className="text-pretty text-lg leading-relaxed">{person.summary}</p>
          </RevealItem>
          <RevealItem>
            <p className="flex gap-3 text-pretty leading-relaxed text-muted-foreground">
              <Users className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
              {person.volunteer}
            </p>
          </RevealItem>
          <RevealItem>
            <p className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              {person.location}
            </p>
          </RevealItem>
        </RevealGroup>

        <RevealGroup className="grid grid-cols-2 gap-4 md:col-span-2">
          {stats.map((s) => (
            <RevealItem key={s.label} className="glass flex flex-col justify-between gap-3 rounded-2xl p-5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">CH-{stats.indexOf(s) + 1}</span>
              <div className="flex flex-col gap-1">
                <span className="font-heading text-2xl font-semibold text-primary md:text-3xl">{s.value}</span>
                <span className="text-sm leading-snug text-muted-foreground">{s.label}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
