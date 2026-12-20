import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useInView } from 'motion/react'
import { profile } from '../data/resume'
import snapshot from '../data/github-activity.json'
import { RevealHeading } from './Sections'
import { Counter, RollButton } from './ui'

interface Day {
  date: string
  count: number
  level: number
}

const API = `https://github-contributions-api.jogruber.de/v4/${profile.github}?y=last`

const isDays = (x: unknown): x is Day[] =>
  Array.isArray(x) && x.length > 300 && x.every((d) => typeof d?.date === 'string' && typeof d?.count === 'number' && typeof d?.level === 'number')

const fmt = (date: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' }).toUpperCase()

const plural = (n: number, word: string) => `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`

/** Saved data first, so the matrix is never empty; live data replaces it when the section gets close. */
function useActivity(near: boolean) {
  const [days, setDays] = useState<Day[]>(snapshot.contributions)
  useEffect(() => {
    if (!near) return
    const ctrl = new AbortController()
    fetch(API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => isDays(d?.contributions) && setDays(d.contributions))
      .catch(() => {}) // keep the saved data
    return () => ctrl.abort()
  }, [near])
  return days
}

function summarise(days: Day[]) {
  let total = 0
  let active = 0
  let run = 0
  let streak = 0
  let best = days[0]
  for (const d of days) {
    total += d.count
    run = d.count > 0 ? run + 1 : 0
    if (d.count > 0) active++
    streak = Math.max(streak, run)
    if (d.count > best.count) best = d
  }
  return { total, active, streak, best }
}

export function GitHubActivity() {
  const ref = useRef<HTMLElement>(null)
  const matrix = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: '600px 0px 600px 0px' })
  const shown = useInView(matrix, { once: true, amount: 0.3 })
  const days = useActivity(near)
  const [picked, setPicked] = useState<Day | null>(null)

  const { total, active, streak, best } = useMemo(() => summarise(days), [days])
  // Columns are weeks starting on Sunday, like on GitHub.
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const weeks = Math.ceil((lead + days.length) / 7)
  const months = useMemo(() => {
    const out: { label: string; week: number }[] = []
    days.forEach((d, i) => {
      if (!d.date.endsWith('-01')) return
      out.push({ label: fmt(d.date, { month: 'short' }), week: Math.floor((lead + i) / 7) })
    })
    return out.filter((m) => m.week <= weeks - 3)
  }, [days, lead, weeks])

  // On phones the year is wider than the screen: start at the latest weeks.
  useEffect(() => {
    const el = matrix.current
    if (!el) return
    const toLatest = () => (el.scrollLeft = el.scrollWidth)
    toLatest()
    const ro = new ResizeObserver(toLatest) // also after rotating the phone
    ro.observe(el)
    return () => ro.disconnect()
  }, [weeks])

  const pick = (e: PointerEvent) => {
    const i = (e.target as HTMLElement).dataset.i
    if (i !== undefined) setPicked(days[Number(i)])
  }

  const last = days[days.length - 1]
  const day = picked ?? last
  const stats = [
    { value: total, label: 'Contributions' },
    { value: active, label: 'Active days' },
    { value: streak, label: 'Longest streak', suffix: 'd' },
    { value: best.count, label: `Best day, ${fmt(best.date, { day: 'numeric', month: 'short' })}` },
  ]

  return (
    <section ref={ref} className="gh" id="github" aria-label="GitHub activity">
      <div className="kicker mono">
        <span>-- GITHUB.</span> <span>[ @{profile.github.toUpperCase()} ]</span> <span className="dim">LAST 12 MONTHS</span>
      </div>
      <RevealHeading lines={["What I've", 'committed.']} />

      <div className="gh-panel">
        <div className="gh-stats">
          {stats.map((s) => (
            <div className="gh-stat" key={s.label}>
              <span className="gh-stat__value">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="mono dim">{s.label.toUpperCase()}</span>
            </div>
          ))}
        </div>

        <div
          ref={matrix}
          className={`gh-scroll ${shown ? 'is-in' : ''}`}
          role="img"
          aria-label={`${plural(total, 'GitHub contribution')} on ${plural(active, 'day')} between ${fmt(days[0].date, { month: 'long', year: 'numeric' })} and ${fmt(last.date, { month: 'long', year: 'numeric' })}`}
          onPointerOver={pick}
          onPointerDown={pick}
          onPointerLeave={() => setPicked(null)}
        >
          <div className="gh-matrix" style={{ '--weeks': weeks } as CSSProperties}>
            {months.map((m) => (
              <span className="gh-month mono dim" key={m.week} style={{ gridColumn: `${m.week + 1} / span 3` }}>
                {m.label}
              </span>
            ))}
            {days.map((d, i) => {
              const week = Math.floor((lead + i) / 7)
              const row = (lead + i) % 7
              return (
                <i
                  key={d.date}
                  data-i={i}
                  data-level={d.level}
                  className={`gh-cell ${picked?.date === d.date ? 'is-picked' : ''}`}
                  style={{ gridColumn: week + 1, gridRow: row + 2, '--delay': `${week * 16 + row * 28}ms` } as CSSProperties}
                />
              )
            })}
          </div>
        </div>

        <div className="gh-foot mono">
          <span>
            {fmt(day.date, { day: '2-digit', month: 'short', year: 'numeric' })}{' '}
            <span className="dim">/ {plural(day.count, 'contribution').toUpperCase()}</span>
          </span>
          <span className="gh-legend dim" aria-hidden>
            LESS
            {[0, 1, 2, 3, 4].map((l) => (
              <i className="gh-key" data-level={l} key={l} />
            ))}
            MORE
          </span>
        </div>
      </div>

      <div className="gh-cta">
        <RollButton href={`https://github.com/${profile.github}`} label="View GitHub" dir="diag" />
      </div>
    </section>
  )
}
