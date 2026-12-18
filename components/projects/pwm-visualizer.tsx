'use client'

import { Fan } from 'lucide-react'
import { useId, useState } from 'react'

const W = 400
const H = 120
const CYCLES = 4

/** Interactive PWM demo: duty cycle changes the square wave, average voltage and motor speed. */
export function PwmVisualizer() {
  const [duty, setDuty] = useState(50)
  const id = useId()
  const period = W / CYCLES
  const high = 20
  const low = H - 20

  let d = `M0 ${low}`
  for (let c = 0; c < CYCLES; c++) {
    const x0 = c * period
    const x1 = x0 + (period * duty) / 100
    d += ` L${x0} ${low} L${x0} ${duty > 0 ? high : low} L${x1} ${duty > 0 ? high : low} L${x1} ${low} L${x0 + period} ${low}`
  }

  const avg = ((5 * duty) / 100).toFixed(2)
  const spin = duty === 0 ? 'none' : `ring-spin ${(2.2 - (duty / 100) * 2).toFixed(2)}s linear infinite`

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-border bg-blueprint p-4 md:p-6">
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full flex-1 touch-none"
          role="img"
          aria-label={`PWM square wave at ${duty} percent duty cycle`}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse' && e.buttons === 0) return
            const r = e.currentTarget.getBoundingClientRect()
            setDuty(Math.round(Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * 100))
          }}
        >
          <line x1="0" y1={high} x2={W} y2={high} stroke="var(--border)" strokeDasharray="4 4" />
          <line x1="0" y1={low} x2={W} y2={low} stroke="var(--border)" />
          <line x1="0" y1={low - ((low - high) * duty) / 100} x2={W} y2={low - ((low - high) * duty) / 100} stroke="var(--accent)" strokeDasharray="6 4" />
          <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="4" y={high - 6} fontSize="10" fill="var(--muted-foreground)" fontFamily="monospace">5V</text>
          <text x="4" y={low + 14} fontSize="10" fill="var(--muted-foreground)" fontFamily="monospace">0V</text>
        </svg>

        <div className="flex items-center gap-4">
          <span className="flex size-20 items-center justify-center rounded-full border-2 border-primary/40 text-primary">
            <Fan className="size-10" style={{ animation: spin }} aria-hidden="true" />
          </span>
          <dl className="flex flex-col gap-1 font-mono text-sm">
            <div className="flex gap-2">
              <dt className="text-muted-foreground">Duty</dt>
              <dd className="text-primary">{duty}%</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-muted-foreground">V_avg</dt>
              <dd className="text-accent">{avg} V</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="font-mono text-xs text-muted-foreground">
          Duty cycle — drag the slider or move over the waveform
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={duty}
          onChange={(e) => setDuty(Number(e.target.value))}
          className="w-full accent-[var(--primary)]"
        />
      </div>
    </div>
  )
}
