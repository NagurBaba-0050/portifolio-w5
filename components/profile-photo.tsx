'use client'

import Image from 'next/image'
import { useState } from 'react'
import { person } from '@/lib/data'

/** Circular photo framed by a rotating circuit ring. Falls back to initials until /images/profile.jpg exists. */
export function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative size-60 md:size-80">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="ring-spin absolute inset-0 size-full">
        <circle cx="100" cy="100" r="96" fill="none" stroke="var(--border)" strokeWidth="1" />
        <circle cx="100" cy="100" r="96" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="40 260 18 285" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <path d="M100 4 v10 l6 6" fill="none" stroke="var(--primary)" strokeOpacity="0.6" strokeWidth="1" />
            <circle cx="106" cy="20" r="2" fill="var(--accent)" />
          </g>
        ))}
      </svg>
      <div className="absolute inset-5 overflow-hidden rounded-full border border-primary/30 bg-secondary md:inset-7">
        {failed ? (
          <div className="flex size-full items-center justify-center bg-blueprint">
            <span className="font-mono text-5xl font-semibold text-primary text-glow md:text-6xl">{person.initials}</span>
          </div>
        ) : (
          <Image
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            fill
            priority
            sizes="(min-width: 768px) 280px, 200px"
            className="object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  )
}
