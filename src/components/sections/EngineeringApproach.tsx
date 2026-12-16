import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../../hooks/useScrollReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'

const STEPS = ['Idea', 'Design', 'Build', 'Integrate', 'Validate', 'Deploy', 'Monitor']

export default function EngineeringApproach() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="Engineering Approach" title="How I get from" accent="idea to production." align="center" />

      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="mt-14 flex flex-wrap items-center justify-center gap-x-2 gap-y-4"
      >
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <motion.span
              variants={{ hidden: { opacity: 0, y: 14, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.08, borderColor: 'var(--color-accent)', y: -2 }}
              className="cursor-default rounded-lg border border-border bg-surface/60 px-4 py-2.5 font-mono text-sm text-ink backdrop-blur-sm transition-shadow hover:shadow-[0_0_18px_-6px_var(--color-accent)]"
            >
              {step}
            </motion.span>
            {i < STEPS.length - 1 && (
              <motion.span
                variants={{ hidden: { opacity: 0, x: -6 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight size={16} className="text-ink-dim" />
              </motion.span>
            )}
          </div>
        ))}
      </motion.div>

      <p className="mx-auto mt-10 max-w-xl text-center text-ink-muted leading-relaxed">
        I focus on building practical systems that are reliable, maintainable, and useful in real-world
        environments.
      </p>
    </section>
  )
}
