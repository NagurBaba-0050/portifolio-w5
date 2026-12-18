'use client'

import { Star } from 'lucide-react'
import useSWR from 'swr'
import { GithubIcon } from '@/components/brand-icons'
import { RevealGroup, RevealItem } from '@/components/motion-primitives'
import { person } from '@/lib/data'

type Repo = { id: number; name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; fork: boolean }

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error('GitHub request failed')
  return (await res.json()) as Repo[]
}

export function GithubRepos() {
  const { data, error, isLoading } = useSWR(
    `https://api.github.com/users/${person.githubUser}/repos?sort=updated&per_page=6`,
    fetcher,
    { revalidateOnFocus: false },
  )
  const repos = data?.filter((r) => !r.fork).slice(0, 6) ?? []

  return (
    <section aria-labelledby="github-heading" className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-10">
      <div className="flex items-center justify-between gap-4">
        <h2 id="github-heading" className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-primary">
          <GithubIcon className="size-4" />
          Latest on GitHub
        </h2>
        <a href={person.github} target="_blank" rel="noreferrer" className="link-underline text-sm text-muted-foreground hover:text-foreground">
          @{person.githubUser}
        </a>
      </div>

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="glass h-24 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : error || repos.length === 0 ? (
        <p className="glass rounded-xl p-5 text-sm text-muted-foreground">
          Repositories couldn&apos;t be loaded right now.{' '}
          <a href={person.github} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
            Browse them on GitHub
          </a>
          .
        </p>
      ) : (
        <RevealGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <RevealItem key={r.id}>
              <a
                href={r.html_url}
                target="_blank"
                rel="noreferrer"
                className="glass flex h-full flex-col gap-2 rounded-xl p-5 transition-colors hover:border-primary/50"
              >
                <span className="truncate font-mono text-sm font-medium text-foreground">{r.name}</span>
                <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{r.description ?? 'No description'}</span>
                <span className="mt-auto flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
                  {r.language ? <span className="text-primary">{r.language}</span> : null}
                  <span className="flex items-center gap-1">
                    <Star className="size-3" aria-hidden="true" />
                    {r.stargazers_count}
                  </span>
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </section>
  )
}
