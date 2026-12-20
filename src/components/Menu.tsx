import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile, sections } from '../data/resume'
import { RollButton, RollLabel } from './ui'

const pad = (n: number) => String(n).padStart(2, '0')

export function Menu() {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.documentElement.classList.add('locked')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('locked')
      window.removeEventListener('keydown', onKey)
      btn.current?.focus()
    }
  }, [open])

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`menu-tab roll-host ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-burger" aria-hidden>
          <i />
          <i />
        </span>
        <RollLabel text={open ? 'CLOSE' : 'MENU'} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            className="menu"
            aria-label="Site"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-grid">
              <ul className="menu-list">
                {[{ id: 'top', label: 'Home', count: 0 }, { id: 'github', label: 'GitHub', count: 0 }, ...sections.map((s) => ({ id: s.id, label: s.label, count: s.items.length })), { id: 'contact', label: 'Contact', count: 0 }].map(
                  (s, i) => (
                    <motion.li
                      key={s.id}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.25 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a href={`#${s.id}`} className="menu-link roll-host" onClick={(e) => go(e, s.id)}>
                        <span className="mono menu-num">{pad(i)}</span>
                        <RollLabel text={s.label} />
                        {s.count > 0 && <span className="mono menu-count">[{pad(s.count)}]</span>}
                      </a>
                    </motion.li>
                  ),
                )}
              </ul>
              <motion.div
                className="menu-side"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <p className="mono dim">[ ELSEWHERE ]</p>
                {profile.socials.map((s) => (
                  <RollButton key={s.label} href={s.href} label={s.label} dir="diag" />
                ))}
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
