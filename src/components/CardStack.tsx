import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { THEMES, type Item, type Section } from '../data/resume'
import { PixelField } from './PixelField'
import { Counter, RichText, RollButton, useMediaQuery } from './ui'

const pad = (n: number, w = 2) => String(n).padStart(w, '0')
const OUT = [0.16, 1, 0.3, 1] as const

/**
 * One full-screen card per resume item. On large screens the cards are
 * sticky siblings, so each new card slides up over the previous one while
 * the covered card shrinks and dims.
 */
export function CardStack({ section }: { section: Section }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = section.items.length
  const stacked = useMediaQuery('(min-width: 900px) and (min-height: 520px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const onScreen = useInView(ref, { margin: '20% 0px 20% 0px' })
  const [active, setActive] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(n > 1 ? Math.round(v * (n - 1)) : 0)
  })

  return (
    <div ref={ref} className={`stack ${stacked ? 'stack--sticky' : ''}`}>
      {section.items.map((item, i) => (
        <StackCard
          key={item.id}
          item={item}
          i={i}
          n={n}
          label={section.label}
          progress={scrollYProgress}
          stacked={stacked}
          // animate the visual only for cards that can actually be seen
          running={onScreen && (!stacked || Math.abs(i - active) <= 1)}
        />
      ))}
    </div>
  )
}

function StackCard({
  item,
  i,
  n,
  label,
  progress,
  stacked,
  running,
}: {
  item: Item
  i: number
  n: number
  label: string
  progress: MotionValue<number>
  stacked: boolean
  running: boolean
}) {
  const theme = THEMES[item.theme!]
  const covered = stacked && n > 1 && i < n - 1
  const range = covered ? [i / (n - 1), (i + 1) / (n - 1)] : [0, 1]
  const scale = useTransform(progress, range, covered ? [1, 0.9] : [1, 1])
  const dim = useTransform(progress, range, covered ? [0, 0.55] : [0, 0])
  const radius = useTransform(progress, range, covered ? [0, 28] : [0, 0])

  // Keep text full size; tighten this card only if its text overflows the panel.
  const panelRef = useRef<HTMLDivElement>(null)
  const [tight, setTight] = useState(false)
  useEffect(() => {
    const p = panelRef.current
    if (!p) return
    const fit = () => {
      // measure at full size, then let React own the class
      const had = p.classList.contains('is-tight')
      p.classList.remove('is-tight')
      const overflows = p.scrollHeight > p.clientHeight + 1
      if (had) p.classList.add('is-tight')
      setTight(stacked && overflows)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(p)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [stacked])

  const words = item.title.split(' ')
  let letterIdx = 0

  return (
    <motion.article
      className={`card ${theme.dark ? 'card--dark' : ''}`}
      style={{ '--card-bg': theme.bg, '--ink': theme.ink, scale, borderRadius: radius } as unknown as CSSProperties}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      aria-label={`${item.title}: ${item.kicker}`}
    >
      <motion.div className="card-dim" style={{ opacity: dim }} aria-hidden />

      <header className="card-head">
        <h3 className={`card-title ${theme.dark ? 'pixel' : ''}`}>
          {words.map((w, wi) => (
            <span className="card-word" key={wi}>
              {[...w].map((c) => {
                const li = letterIdx++
                return (
                  <span className="letter-mask" key={li}>
                    <motion.span
                      style={{ display: 'inline-block' }}
                      variants={{ hidden: { y: '110%' }, show: { y: '0%' } }}
                      transition={{ duration: 0.9, delay: 0.05 + li * 0.03, ease: OUT }}
                    >
                      {c}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </h3>
        <motion.div
          className="card-meta mono"
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {item.period && <span>{item.period.toUpperCase()}</span>}
          {item.location && <span>{item.location.toUpperCase()}</span>}
          <span>
            {pad(i + 1)} / {pad(n)}
          </span>
        </motion.div>
      </header>

      <div className="card-body">
        <motion.div
          ref={panelRef}
          className={`card-panel ${tight ? 'is-tight' : ''}`}
          variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, show: { clipPath: 'inset(0 0 0% 0)' } }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="panel-top mono">
            <span>-- {pad(i + 1, 3)}.</span>
            <span>[ {label.toUpperCase()} ]</span>
          </div>
          <div className="panel-role">
            <strong>{item.kicker}</strong>
            {item.org && <span className="mono panel-org">{item.org}</span>}
          </div>
          {item.points.length > 0 && (
            <ul className="panel-points">
              {item.points.map((p, pi) => (
                <motion.li
                  key={pi}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  transition={{ duration: 0.6, delay: 0.55 + pi * 0.1, ease: OUT }}
                >
                  <RichText text={p} />
                </motion.li>
              ))}
            </ul>
          )}
          <div className={`panel-tags ${item.points.length <= 1 ? 'panel-tags--big' : ''}`}>
            {item.tags.map((t, ti) => (
              <motion.span
                className="tag mono"
                key={t}
                variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.35, delay: 0.8 + ti * 0.04, ease: OUT }}
              >
                # {t}
              </motion.span>
            ))}
          </div>
          {(item.link || item.links) && (
            <div className="panel-link">
              {[...(item.link ? [item.link] : []), ...(item.links ?? [])].map((l) => (
                <RollButton key={l.href} href={l.href} label={l.label} dir="diag" />
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          className="card-visual"
          variants={{ hidden: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }}
          transition={{ duration: 1, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
        >
          <PixelField kind={item.visual} palette={theme.palette} running={running} seed={i + 1} />
          <div className="visual-overlay">
            {item.stats ? (
              <div className={`visual-stats visual-stats--${item.stats.length}`}>
                {item.stats.map((s) => (
                  <div className="visual-stat" key={s.label}>
                    <span className="visual-stat__value">
                      <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                    </span>
                    <span className="visual-stat__label mono">{s.label.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            ) : item.badge ? (
              <span className="visual-badge pixel">{item.badge}</span>
            ) : (
              <span className="visual-badge pixel">{item.tags.length} tools</span>
            )}
          </div>
          <span className="visual-corner mono">[ FIG. {pad(i + 1)} ]</span>
        </motion.div>
      </div>
    </motion.article>
  )
}
