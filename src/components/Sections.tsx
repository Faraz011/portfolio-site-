import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { profile, sections, THEMES, type Section, type ThemeKey } from '../data/resume'
import { Arrow, RollButton, RollLabel } from './ui'
import { CardStack } from './CardStack'

export const pad = (n: number, w = 2) => String(n).padStart(w, '0')

function RevealChar({ c, i, total, progress }: { c: string; i: number; total: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [i / total, (i + 1) / total], [0.14, 1])
  return <motion.span style={{ opacity }}>{c === ' ' ? ' ' : c}</motion.span>
}

/** Big two-line heading on white blocks; letters darken as you scroll it into view. */
export function RevealHeading({ lines }: { lines: readonly [string, string] }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.35'] })
  const total = lines.join('').length
  let k = 0
  return (
    <h2 ref={ref} className="reveal-heading" aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span className={`rh-line rh-line--${li}`} key={li} aria-hidden>
          <span className="block">
            {[...line].map((c) => {
              const i = k++
              return <RevealChar key={i} c={c} i={i} total={total} progress={scrollYProgress} />
            })}
          </span>
        </span>
      ))}
    </h2>
  )
}

// Light gradients only, so the tile's dark hover text stays readable.
const TILE_THEMES: ThemeKey[] = ['rose', 'aurora', 'ice', 'ember', 'lime']

export function SectionIndex() {
  return (
    <section className="index" id="index">
      <div className="index-head">
        <RevealHeading lines={["What's", 'inside?']} />
      </div>
      <div className="index-grid">
        {sections.map((s, i) => (
          <motion.a
            href={`#${s.id}`}
            className="index-tile roll-host"
            key={s.id}
            style={{ '--tile-bg': THEMES[TILE_THEMES[i % TILE_THEMES.length]].bg } as CSSProperties}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="index-tile__top mono">
              <span>-- {pad(i + 1, 3)}.</span>
              <span>{pad(s.items.length)}</span>
            </span>
            <span className="index-tile__title">{s.label}</span>
            <span className="index-tile__items mono">
              {s.items.map((it) => (
                <span key={it.id}># {it.title}</span>
              ))}
            </span>
            <span className="index-tile__go mono">
              <RollLabel text="OPEN" />
              <Arrow dir="down" />
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export function ResumeSection({ section, index }: { section: Section; index: number }) {
  const n = section.items.length
  return (
    <section id={section.id} className="rsec" aria-label={section.label}>
      <div className="rsec-intro">
        <div className="kicker mono">
          <span>-- {pad(index + 1, 3)}.</span> <span>[ {section.label.toUpperCase()} ]</span>{' '}
          <span className="dim">
            {pad(n)} {n === 1 ? 'ENTRY' : 'ENTRIES'}
          </span>
        </div>
        <RevealHeading lines={section.heading} />
        <motion.p
          className="rsec-blurb"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8 }}
        >
          {section.blurb}
        </motion.p>
      </div>
      <CardStack section={section} />
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="kicker mono">
        <span>-- CONTACT.</span> <span className="dim">[ SAY HELLO ]</span>
      </div>
      <RevealHeading lines={["Let's build", 'something.']} />
      <p className="footer-copy">Have a role, a project or an idea worth shipping? My inbox is open.</p>
      <div className="footer-cta">
        <RollButton href={`mailto:${profile.email}`} label={profile.email} />
      </div>
      <ul className="footer-links">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a
              className="roll-host"
              href={s.href}
              {...(/^https?:/.test(s.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <RollLabel text={s.label.toUpperCase()} />
              <Arrow dir="diag" />
            </a>
          </li>
        ))}
      </ul>
      <div className="footer-bottom mono">
        <span>
          © {new Date().getFullYear()} {profile.first} {profile.last}
        </span>
        <span>{profile.location.toUpperCase()}</span>
        <a href="#top" className="roll-host">
          <RollLabel text="BACK TO TOP" />
        </a>
      </div>
      <div className="footer-giant pixel" aria-hidden>
        {profile.first}
      </div>
    </footer>
  )
}
