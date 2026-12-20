import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { sections } from './data/resume'
import { GitHubActivity } from './components/GitHubActivity'
import { Hero } from './components/Hero'
import { Menu } from './components/Menu'
import { Footer, ResumeSection, SectionIndex } from './components/Sections'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40 })
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX }} aria-hidden />
      <Menu />
      <main>
        <Hero />
        <SectionIndex />
        <GitHubActivity />
        {sections.map((s, i) => (
          <ResumeSection key={s.id} section={s} index={i} />
        ))}
      </main>
      <Footer />
    </MotionConfig>
  )
}
