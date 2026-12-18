'use client'

import { useEffect, useRef } from 'react'

/** Mouse-reactive waveform field. Cursor X shifts frequency, cursor Y shifts amplitude. */
export default function Oscilloscope() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = { x: 0.5, y: 0.5 }
    const cur = { x: 0.5, y: 0.5 }
    let raf = 0
    let t = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const colors = () => {
      const s = getComputedStyle(document.documentElement)
      return [s.getPropertyValue('--primary').trim(), s.getPropertyValue('--accent').trim()]
    }

    const draw = () => {
      const [primary, accent] = colors()
      cur.x += (target.x - cur.x) * 0.06
      cur.y += (target.y - cur.y) * 0.06
      ctx.clearRect(0, 0, w, h)

      const traces = [
        { color: primary, amp: 0.16, freq: 1.0, speed: 1, width: 2, alpha: 0.9 },
        { color: accent, amp: 0.1, freq: 1.7, speed: -0.7, width: 1.5, alpha: 0.6 },
        { color: primary, amp: 0.06, freq: 3.1, speed: 1.6, width: 1, alpha: 0.35 },
      ]

      traces.forEach((tr, i) => {
        const amp = h * tr.amp * (0.5 + (1 - cur.y) * 1.1)
        const freq = tr.freq * (0.6 + cur.x * 1.6)
        ctx.beginPath()
        ctx.lineWidth = tr.width
        ctx.strokeStyle = tr.color
        ctx.globalAlpha = tr.alpha
        ctx.shadowColor = tr.color
        ctx.shadowBlur = i === 0 ? 12 : 0
        for (let x = 0; x <= w; x += 3) {
          const p = x / w
          const envelope = Math.sin(p * Math.PI)
          const y = h / 2 + Math.sin(p * Math.PI * 2 * freq * 2 + t * tr.speed) * amp * envelope
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      })
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      t += 0.03
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target.x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1)
      target.y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)

    const visibility = new IntersectionObserver(([entry]) => {
      if (reduce) return
      cancelAnimationFrame(raf)
      if (entry.isIntersecting) raf = requestAnimationFrame(draw)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      visibility.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
}
