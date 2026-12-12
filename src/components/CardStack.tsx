import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { motion, useInView, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { THEMES, type Item, type Section } from '../data/resume'
import { PixelField } from './PixelField'
import { Counter, RichText, RollButton, useMediaQuery } from './ui'

const pad = (n: number, w = 2) => String(n).padStart(w, '0')
const OUT = [0.16, 1, 0.3, 1] as const

/**
 * Measures the cards so the scroll animation works whatever their height.
 * Each card's height is also exposed to CSS as --card-h, which decides where
 * a card taller than the screen gets pinned.
 */
function useStackGeometry(ref: RefObject<HTMLDivElement | null>) {
  const [geo, setGeo] = useState<{ vh: number; heights: number[] }>({ vh: 0, heights: [] })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const cards = [...el.children] as HTMLElement[]
    const measure = () => {
      const vh = document.documentElement.clientHeight
      const heights = cards.map((c) => c.offsetHeight)
      cards.forEach((c, i) => c.style.setProperty('--card-h', `${heights[i]}px`))
      setGeo((g) => (g.vh === vh && g.heights.join() === heights.join() ? g : { vh, heights }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    cards.forEach((c) => ro.observe(c))
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref])
  return geo
}

/**
 * One full-screen card per resume item. The cards are sticky siblings, so each
 * new card slides up over the previous one while the covered card shrinks and
 * dims. On large screens every card is exactly one screen tall. On small
 * screens a card can be taller: it scrolls until its bottom edge is reached,
 * then stays pinned there while the next card covers it.
 */
export function CardStack({ section }: { section: Section }) {
  const ref = useRef<HTMLDivElement>(null)
  const n = section.items.length
  const fitted = useMediaQuery('(min-width: 900px) and (min-height: 520px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const onScreen = useInView(ref, { margin: '20% 0px 20% 0px' })
  const [active, setActive] = useState(0)

  const { vh, heights } = useStackGeometry(ref)
  const total = heights.reduce((a, b) => a + b, 0)
  const travel = total - vh
  // distance from the top of the stack to the bottom edge of card i
  const bottomOf = (i: number) => heights.slice(0, i + 1).reduce((a, b) => a + b, 0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (n < 2 || travel <= 0) return setActive(0)
    const middle = v * travel + vh / 2
    const i = heights.findIndex((_, k) => middle < bottomOf(k))
    setActive(i < 0 ? n - 1 : i)
  })

  return (
    <div ref={ref} className={`stack ${fitted ? 'stack--sticky' : 'stack--pinned'}`}>
      {section.items.map((item, i) => (
        <StackCard
          key={item.id}
          item={item}
          i={i}
          n={n}
          label={section.label}
          progress={scrollYProgress}
          // scroll progress at which the next card starts and finishes covering this one
          cover={i < n - 1 && travel > 0 ? [(bottomOf(i) - vh) / travel, bottomOf(i) / travel] : null}
          fitted={fitted}
          // animate the visual only for cards that can actually be seen
          running={onScreen && Math.abs(i - active) <= 1}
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
  cover,
  fitted,
  running,
}: {
  item: Item
  i: number
  n: number
  label: string
  progress: MotionValue<number>
  cover: [number, number] | null
  fitted: boolean
  running: boolean
}) {
  const theme = THEMES[item.theme!]
  // 0 = fully visible, 1 = fully covered by the next card
  const covered = useTransform(() => {
    const v = progress.get()
    return cover ? Math.min(1, Math.max(0, (v - cover[0]) / (cover[1] - cover[0]))) : 0
  })
  const scale = useTransform(covered, [0, 1], [1, 0.9])
  const dim = useTransform(covered, [0, 1], [0, 0.55])
  const radius = useTransform(covered, [0, 1], [0, 28])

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
      setTight(fitted && overflows)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(p)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [fitted])

  const words = item.title.split(' ')
  let letterIdx = 0

  return (
    <motion.article
      className={`card ${theme.dark ? 'card--dark' : ''}`}
      style={{ '--card-bg': theme.bg, '--ink': theme.ink, scale, borderRadius: radius } as unknown as CSSProperties}
      initial="hidden"
      whileInView="show"
      // tall cards on small screens may never be 35% visible at once
      viewport={{ once: true, amount: fitted ? 0.35 : 0.15 }}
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
