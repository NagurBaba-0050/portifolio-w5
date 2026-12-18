import { Award, GraduationCap, Heart, Languages } from 'lucide-react'
import { RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { certifications, education, interests, languages } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Education() {
  return (
    <section id="education" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading index="05" label="Education" title="Education, certifications and beyond." />

      <RevealGroup className="grid gap-4 md:grid-cols-2">
        {education.map((e) => (
          <RevealItem key={e.school} className="glass flex gap-4 rounded-2xl p-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 text-primary">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-primary">{e.period}</span>
              <h3 className="text-lg font-semibold">{e.school}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {e.degree} · {e.location}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      <RevealGroup className="grid gap-4 md:grid-cols-3">
        <RevealItem className="glass flex flex-col gap-4 rounded-2xl p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <Award className="size-4 text-primary" aria-hidden="true" />
            Certification
          </h3>
          {certifications.map((c) => (
            <div key={c.title} className="flex flex-col gap-1">
              <p className="text-lg font-semibold">{c.title}</p>
              <p className="text-sm text-muted-foreground">
                {c.issuer} · {c.detail}
              </p>
            </div>
          ))}
        </RevealItem>

        <RevealItem className="glass flex flex-col gap-4 rounded-2xl p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <Languages className="size-4 text-primary" aria-hidden="true" />
            Languages
          </h3>
          <ul className="flex flex-col gap-3">
            {languages.map((l) => (
              <li key={l.name} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex flex-col">
                  <span className="font-medium">{l.name}</span>
                  <span className="text-xs text-muted-foreground">{l.level}</span>
                </span>
                <span className="flex gap-1" role="img" aria-label={`${l.score} of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={cn('size-2 rounded-full', n <= l.score ? 'bg-primary' : 'bg-border')} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </RevealItem>

        <RevealItem className="glass flex flex-col gap-4 rounded-2xl p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <Heart className="size-4 text-primary" aria-hidden="true" />
            Interests
          </h3>
          <ul className="flex flex-wrap gap-2">
            {interests.map((i) => (
              <li key={i} className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-sm">
                {i}
              </li>
            ))}
          </ul>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
