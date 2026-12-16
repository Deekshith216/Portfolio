import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Github, Linkedin, ChevronDown } from 'lucide-react'
import { personal } from '../../data/personal.ts'
import Terminal from '../ui/Terminal.tsx'
import Magnetic from '../ui/Magnetic.tsx'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawY, { stiffness: 200, damping: 24 })
  const rotateY = useSpring(rawX, { stiffness: 200, damping: 24 })

  function handleTiltMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = tiltRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 10)
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * -10)
  }

  function handleTiltLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-2 md:px-8">
        <div>
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-ink-muted backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-2" />
            </span>
            Open to AI &amp; Software Engineering Opportunities
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-6 text-[clamp(2.3rem,5vw,3.4rem)] font-extrabold leading-[1.08] tracking-tight text-ink"
          >
            Building <span className="text-gradient">AI-Powered Applications</span> &amp; Automation Systems
          </motion.h1>

          <motion.p {...fadeUp(0.22)} className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
            Software Engineer focused on Generative AI, LLM applications, Python automation, backend systems, and
            cloud-hosted solutions.
          </motion.p>

          <motion.div {...fadeUp(0.34)} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.35}>
              <a
                href="#projects"
                className="shine inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:shadow-[0_0_30px_-4px_var(--color-accent)]"
              >
                View Projects
                <motion.span
                  className="inline-flex"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </a>
            </Magnetic>
            <Magnetic strength={0.35}>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener"
                className="shine inline-flex items-center gap-2 rounded-lg border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-accent"
              >
                <Github size={16} />
                GitHub
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-lg border border-border text-ink-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Linkedin size={17} />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center [perspective:1200px] md:justify-end"
        >
          <motion.div
            ref={tiltRef}
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          >
            <Terminal />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-dim transition-colors hover:text-accent sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}
