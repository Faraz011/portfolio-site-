import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data/resume'
import { Orb, PixelCorner, RollButton } from './ui'

const EASE = [0.76, 0, 0.24, 1] as const

function Block({ children, delay, className = '' }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <motion.span
      className={`block ${className}`}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: 'inset(0 0% 0 0)' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  )
}

/** Letters drop in, and each one flips to the pixel font on hover. */
function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span className="letter-mask" key={i}>
          <motion.span
            className="hover-letter"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.8, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  return (
    <section
      ref={ref}
      className="hero"
      id="top"
      onPointerMove={(e) => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      <div className="hero-spot" aria-hidden />

      <motion.div
        className="corner-anim"
        initial={{ x: 120, y: -120, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
      >
        <PixelCorner corner="tr">
          <Orb icon="spark" />
        </PixelCorner>
      </motion.div>
      <motion.div
        className="corner-anim"
        initial={{ x: -120, y: 120, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.45, ease: EASE }}
      >
        <PixelCorner corner="bl">
          <Orb
            icon="forward"
            label="Scroll to sections"
            onClick={() => document.getElementById('index')?.scrollIntoView({ behavior: 'smooth' })}
          />
        </PixelCorner>
      </motion.div>

      <div className="hero-inner">
        <h1 className="hero-title" aria-label={`${profile.first} ${profile.last}`}>
          <span className="hero-row">
            <Block delay={0.15} className="hero-tag">
              {profile.tag}
            </Block>
            <Block delay={0.3} className="hero-first">
              <Letters text={profile.first} delay={0.55} />
            </Block>
          </span>
          <span className="hero-row">
            <Block delay={0.5} className="hero-last pixel">
              <Letters text={`${profile.last}.`} delay={0.75} />
            </Block>
          </span>
        </h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.tagline}
        </motion.p>

        <div className="hero-socials">
          {profile.socials.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.25 + i * 0.08 }}
              style={{ '--d': i } as CSSProperties}
            >
              <RollButton href={s.href} label={s.label} dir={s.label === 'Email' ? 'right' : 'diag'} />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="hero-foot mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span>[ {profile.role.toUpperCase()} ]</span>
        <span>{profile.location.toUpperCase()}</span>
        <span className="hero-scroll">SCROLL</span>
      </motion.div>
    </section>
  )
}
