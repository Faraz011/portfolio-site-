import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

/** Renders **bold** markup as highlighted spans. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="hl">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

/** Text whose letters roll up on hover of the closest `.roll-host`. */
export function RollLabel({ text }: { text: string }) {
  return (
    <span className="roll" aria-label={text}>
      {[...text].map((c, i) => {
        const ch = c === ' ' ? ' ' : c
        return (
          <span className="roll-ch" style={{ '--i': i } as CSSProperties} aria-hidden key={i}>
            <span>{ch}</span>
            <span>{ch}</span>
          </span>
        )
      })}
    </span>
  )
}

export function Arrow({ dir = 'right' }: { dir?: 'right' | 'down' | 'up' | 'diag' }) {
  const rot = { right: 0, down: 90, up: -90, diag: -45 }[dir]
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M1 8h12M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  )
}

/** Gradient arrow tile + bordered label, like a ticket button. */
export function RollButton({
  href,
  label,
  dir = 'right',
  className = '',
  onClick,
}: {
  href: string
  label: string
  dir?: 'right' | 'down' | 'up' | 'diag'
  className?: string
  onClick?: (e: React.MouseEvent) => void
}) {
  const external = /^https?:/.test(href)
  return (
    <a
      className={`btn roll-host ${className}`}
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="btn-icon">
        <Arrow dir={dir} />
      </span>
      <span className="btn-label">
        <RollLabel text={label.toUpperCase()} />
      </span>
    </a>
  )
}

export function Counter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduced) return setV(value)
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, value, reduced])
  return (
    <span ref={ref} className="counter">
      {prefix}
      {v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}

export function useMediaQuery(q: string) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    // some browsers skip the change event on resize, so re-check on resize too
    window.addEventListener('resize', on)
    return () => {
      mq.removeEventListener('change', on)
      window.removeEventListener('resize', on)
    }
  }, [q])
  return m
}

/** Stepped "pixel staircase" gradient block used in corners. */
export function PixelCorner({ corner, children }: { corner: 'tr' | 'bl'; children?: ReactNode }) {
  return (
    <div className={`pixel-corner pixel-corner--${corner}`} aria-hidden>
      <div className="pixel-corner__shape" />
      {children}
    </div>
  )
}

export function Orb({ icon, onClick, label }: { icon: 'spark' | 'forward' | 'arrow'; onClick?: () => void; label?: string }) {
  const glyph =
    icon === 'spark' ? (
      <path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10z" fill="currentColor" />
    ) : icon === 'forward' ? (
      <path d="M3 5l7 7-7 7M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" />
    ) : (
      <path d="M12 3v16M5 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" />
    )
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className="orb" onClick={onClick} aria-label={label} {...(onClick ? { type: 'button' as const } : {})}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
        {glyph}
      </svg>
    </Tag>
  )
}
