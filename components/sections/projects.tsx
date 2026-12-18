'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { RevealGroup, RevealItem, SectionHeading } from '@/components/motion-primitives'
import { ProjectCard } from '@/components/projects/project-card'
import { projects, type Project } from '@/lib/data'

const ProjectModal = dynamic(() => import('@/components/projects/project-modal'), { ssr: false })

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-6 py-20 md:py-28">
      <SectionHeading
        index="03"
        label="Projects"
        title="Prototypes that left the breadboard."
        description="Open any project for the block diagram, circuit wiring, challenges and results."
      />
      <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <RevealItem key={p.id} className="h-full">
            <ProjectCard project={p} onOpen={() => setSelected(p)} />
          </RevealItem>
        ))}
      </RevealGroup>
      {selected ? <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  )
}
