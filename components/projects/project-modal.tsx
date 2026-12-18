'use client'

import { AlertTriangle, CheckCircle2, Maximize2, PlayCircle } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Project } from '@/lib/data'
import { BlockDiagram } from './block-diagram'
import { ProcessTimeline } from './process-timeline'
import { PwmVisualizer } from './pwm-visualizer'

type Img = { src: string; alt: string; caption?: string }

function Lightbox({ image, onClose }: { image: Img | null; onClose: () => void }) {
  return (
    <Dialog open={!!image} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-[calc(100%-1rem)] border-border bg-popover p-2 sm:max-w-5xl">
        <DialogTitle className="sr-only">{image?.caption ?? image?.alt ?? 'Image'}</DialogTitle>
        {image ? (
          <figure className="flex flex-col gap-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary">
              <Image src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain" />
            </div>
            {image.caption ? <figcaption className="px-2 pb-1 font-mono text-xs text-muted-foreground">{image.caption}</figcaption> : null}
          </figure>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function Thumb({ image, onOpen }: { image: Img; onOpen: (i: Img) => void }) {
  return (
    <figure className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => onOpen(image)}
        className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary"
        aria-label={`Enlarge: ${image.caption ?? image.alt}`}
      >
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 360px, 90vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-lg bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="size-4" aria-hidden="true" />
        </span>
      </button>
      {image.caption ? <figcaption className="font-mono text-xs leading-relaxed text-muted-foreground">{image.caption}</figcaption> : null}
    </figure>
  )
}

function List({ items, icon: Icon, tone }: { items: string[]; icon: typeof CheckCircle2; tone: string }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed">
          <Icon className={`mt-0.5 size-4 shrink-0 ${tone}`} aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  )
}

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [zoom, setZoom] = useState<Img | null>(null)
  if (!project) return null

  const hasCircuit = !!project.circuits?.length || project.id === 'dc-motor'
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'diagram', label: 'Block Diagram' },
    hasCircuit && { id: 'circuit', label: project.id === 'dc-motor' ? 'PWM Demo' : 'Circuit' },
    project.challenges && { id: 'challenges', label: 'Challenges' },
    { id: 'results', label: 'Results' },
  ].filter(Boolean) as { id: string; label: string }[]

  return (
    <>
      <Dialog open onOpenChange={(o) => !o && onClose()}>
        <DialogContent className="max-h-[90svh] max-w-[calc(100%-1rem)] overflow-y-auto border-border bg-popover p-5 sm:max-w-3xl md:p-8">
          <DialogHeader className="text-left">
            <p className="font-mono text-xs text-primary">
              {project.board} · {project.meta}
              {project.team ? ` · Team ${project.team}` : ''}
            </p>
            <DialogTitle className="font-heading text-2xl md:text-3xl">{project.title}</DialogTitle>
            <DialogDescription className="leading-relaxed">{project.course ?? project.summary}</DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-2">
            <TabsList className="h-auto w-full flex-wrap justify-start">
              {tabs.map((t) => (
                <TabsTrigger key={t.id} value={t.id} className="flex-none">
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="overview" className="mt-5 flex flex-col gap-6">
              {project.overview.map((p) => (
                <p key={p} className="text-pretty leading-relaxed">
                  {p}
                </p>
              ))}
              {project.highlights.map((h) => (
                <div key={h.title} className="flex flex-col gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{h.title}</h3>
                  <List items={h.items} icon={CheckCircle2} tone="text-accent" />
                </div>
              ))}
              {project.process ? (
                <div className="flex flex-col gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Build process</h3>
                  <ProcessTimeline steps={project.process} />
                </div>
              ) : null}
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full border border-primary/30 px-2.5 py-1 font-mono text-xs text-primary">
                    {t}
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="diagram" className="mt-5">
              <BlockDiagram diagram={project.diagram} />
            </TabsContent>

            {hasCircuit ? (
              <TabsContent value="circuit" className="mt-5">
                {project.id === 'dc-motor' ? (
                  <PwmVisualizer />
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2">
                    {project.circuits?.map((c) => (
                      <Thumb key={c.src} image={c} onOpen={setZoom} />
                    ))}
                  </div>
                )}
              </TabsContent>
            ) : null}

            {project.challenges ? (
              <TabsContent value="challenges" className="mt-5">
                <List items={project.challenges} icon={AlertTriangle} tone="text-warning" />
              </TabsContent>
            ) : null}

            <TabsContent value="results" className="mt-5 flex flex-col gap-6">
              {project.results ? <List items={project.results} icon={CheckCircle2} tone="text-accent" /> : null}
              <div className="grid gap-5 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <Thumb key={g.src} image={g} onOpen={setZoom} />
                ))}
                {project.videoUrl !== undefined ? (
                  project.videoUrl ? (
                    <video src={project.videoUrl} controls preload="metadata" className="aspect-[4/3] w-full rounded-xl border border-border bg-secondary" />
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-secondary/50 text-muted-foreground">
                      <PlayCircle className="size-8" aria-hidden="true" />
                      <span className="font-mono text-xs">Demo video coming soon</span>
                    </div>
                  )
                ) : null}
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
      <Lightbox image={zoom} onClose={() => setZoom(null)} />
    </>
  )
}
