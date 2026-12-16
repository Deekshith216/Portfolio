import { motion, useScroll, useSpring } from 'framer-motion'

// Thin gradient progress bar pinned to the very top of the viewport, filling
// as the user scrolls through the page.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-2 to-accent"
      aria-hidden="true"
    />
  )
}
