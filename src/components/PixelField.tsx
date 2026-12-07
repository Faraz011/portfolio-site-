import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Visual } from '../data/resume'

const hexToRgb = (h: string) => {
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const hash = (x: number, y: number, z: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return s - Math.floor(s)
}

/** Field value in [0,1] for a cell at normalised (x,y) and time t. */
function field(kind: Visual, x: number, y: number, t: number, seed: number): number {
  switch (kind) {
    case 'halftone': {
      const v = Math.sin(x * 6 + t * 0.8 + Math.sin(y * 4 + t * 0.5 + seed) * 1.6) * Math.cos(y * 5 - t * 0.6)
      return 0.5 + 0.5 * v
    }
    case 'wave': {
      // voice / audio equaliser: symmetric band around the centre line
      const a = Math.abs(Math.sin(x * 9 + t * 2.6 + seed) * Math.sin(x * 2.7 - t * 1.1)) * 0.75 + 0.06
      const d = Math.abs(y - 0.5) * 2
      return Math.max(0, Math.min(1, (a - d) * 5 + 0.15))
    }
    case 'grid': {
      // blocks of cells switching like rows lighting up in a table
      const bx = Math.floor(x * 8), by = Math.floor(y * 8)
      const phase = Math.floor(t * 1.3 + hash(bx, by, seed) * 4)
      const on = hash(bx, by, phase) > 0.55 ? 1 : 0.12
      return on * (0.6 + 0.4 * Math.sin(t * 2 + bx + by))
    }
    case 'rings': {
      const dx = x - 0.5, dy = (y - 0.5) * 0.8
      const d = Math.sqrt(dx * dx + dy * dy)
      return 0.5 + 0.5 * Math.sin(d * 22 - t * 2.4 + seed)
    }
    case 'bars': {
      const col = Math.floor(x * 18)
      const h = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.4 + col * 0.7 + seed)) * (0.4 + 0.6 * hash(col, 1, seed))
      return 1 - y < h ? 0.55 + 0.45 * (1 - y) : 0.05
    }
    case 'scatter':
    default: {
      const v = Math.sin(x * 13 + t) * Math.sin(y * 11 - t * 0.7 + seed) * Math.sin((x + y) * 7 + t * 1.3)
      return Math.max(0, v) * 1.6
    }
  }
}

export function PixelField({
  kind,
  palette,
  running,
  seed = 0,
  cell = 12,
}: {
  kind: Visual
  palette: [string, string, string]
  running: boolean
  seed?: number
  cell?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: -10, y: -10 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const cols = palette.map(hexToRgb)
    let w = 0, h = 0, raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const colorAt = (u: number) => {
      const s = Math.max(0, Math.min(1, u)) * 2
      const [a, b] = s < 1 ? [cols[0], cols[1]] : [cols[1], cols[2]]
      const f = s < 1 ? s : s - 1
      return `rgb(${a[0] + (b[0] - a[0]) * f | 0},${a[1] + (b[1] - a[1]) * f | 0},${a[2] + (b[2] - a[2]) * f | 0})`
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const nx = Math.ceil(w / cell), ny = Math.ceil(h / cell)
      const round = kind === 'halftone' || kind === 'rings'
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < nx; i++) {
          const x = i / nx, y = j / ny
          let v = field(kind, x, y, t, seed)
          const px = pointer.current.x - x, py = (pointer.current.y - y) * (h / w)
          const pd = Math.sqrt(px * px + py * py)
          if (pd < 0.18) v += (1 - pd / 0.18) * 0.7
          v = Math.min(1, v)
          if (v < 0.06) continue
          const s = cell * 0.86 * v
          ctx.fillStyle = colorAt(x * 0.65 + y * 0.35)
          ctx.globalAlpha = 0.35 + 0.65 * v
          const cx = i * cell + cell / 2, cy = j * cell + cell / 2
          if (round) {
            ctx.beginPath()
            ctx.arc(cx, cy, s / 2, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (ms: number) => {
      draw(ms / 1000)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (!running || reduced) draw(seed * 3)
    })
    ro.observe(canvas)

    if (running && !reduced) raf = requestAnimationFrame(loop)
    else draw(seed * 3)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [kind, palette, running, seed, cell, reduced])

  return (
    <canvas
      ref={ref}
      className="pixel-field"
      aria-hidden
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
      }}
      onPointerLeave={() => (pointer.current = { x: -10, y: -10 })}
    />
  )
}
