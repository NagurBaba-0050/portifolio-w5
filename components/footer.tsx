import { ArrowUp } from 'lucide-react'
import { CircuitTrace } from '@/components/circuit-trace'
import { person } from '@/lib/data'

export function Footer() {
  return (
    <footer className="flex flex-col gap-6 pb-10">
      <CircuitTrace />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <p className="font-mono text-xs">
          {'© 2026 '}
          {person.name}
          {' · Designed & built with code and solder.'}
        </p>
        <a href="#top" className="flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-xs transition-colors hover:bg-secondary hover:text-foreground">
          <ArrowUp className="size-4" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  )
}
