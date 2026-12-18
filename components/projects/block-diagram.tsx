import type { Project } from '@/lib/data'

function Node({ label, variant = 'io' }: { label: string; variant?: 'io' | 'core' }) {
  return (
    <div
      className={
        variant === 'core'
          ? 'flex min-h-24 items-center justify-center rounded-xl border-2 border-primary bg-primary/10 px-5 py-4 text-center font-mono text-sm font-semibold text-primary shadow-[0_0_30px_var(--glow)]'
          : 'rounded-lg border border-border bg-secondary/70 px-3 py-2 text-center font-mono text-xs leading-relaxed'
      }
    >
      {label}
    </div>
  )
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center md:w-12">
      <div className="flow-line-y h-8 w-0.5 md:hidden" />
      <div className="flow-line hidden h-0.5 w-full md:block" />
    </div>
  )
}

/** System block diagram — signal lines animate on hover/focus. */
export function BlockDiagram({ diagram }: { diagram: Project['diagram'] }) {
  return (
    <figure className="flex flex-col gap-4">
      <div tabIndex={0} className="group flex flex-col items-stretch rounded-xl border border-border bg-blueprint p-4 md:flex-row md:items-center md:p-6">
        <div className="flex flex-col gap-2 md:flex-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Inputs</span>
          {diagram.inputs.map((i) => (
            <Node key={i} label={i} />
          ))}
        </div>
        <Connector />
        <div className="md:flex-1">
          <Node label={diagram.core} variant="core" />
        </div>
        <Connector />
        <div className="flex flex-col gap-2 md:flex-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Outputs</span>
          {diagram.outputs.map((o) => (
            <Node key={o} label={o} />
          ))}
        </div>
      </div>
      <figcaption className="font-mono text-xs text-muted-foreground">Hover or focus the diagram to watch the signal flow.</figcaption>
    </figure>
  )
}
