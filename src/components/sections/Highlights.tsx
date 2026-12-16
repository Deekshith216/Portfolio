import { motion } from 'framer-motion'
import { Clock, Brain, CloudCog, Network } from 'lucide-react'
import { useCardEffects } from '../../hooks/useCardEffects.ts'

const HIGHLIGHTS = [
  { icon: Clock, value: '2+ Years', label: 'Software Engineering Experience' },
  { icon: Brain, value: 'AI + Automation', label: 'Core Engineering Focus' },
  { icon: CloudCog, value: 'Cloud Systems', label: 'AWS & DigitalOcean' },
  { icon: Network, value: 'Backend Workflows', label: 'APIs & Database Integrations' },
]

function HighlightCard({
  icon: Icon,
  value,
  label,
  index,
}: {
  icon: typeof Clock
  value: string
  label: string
  index: number
}) {
  const { ref, isInView, onMouseMove, onMouseLeave } = useCardEffects({ delay: index * 0.08 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={{ y: -4 }}
      className="spotlight group rounded-xl border border-border bg-surface/60 p-6 text-center backdrop-blur-sm transition-colors hover:border-accent/50"
    >
      <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-accent-2 transition-transform duration-300 group-hover:scale-110 group-hover:text-accent">
        <Icon size={16} />
      </span>
      <div className="mt-3 font-mono text-xl font-bold text-accent-2 md:text-2xl">{value}</div>
      <div className="mt-2 text-sm text-ink-muted">{label}</div>
    </motion.div>
  )
}

export default function Highlights() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {HIGHLIGHTS.map((h, i) => (
          <HighlightCard key={h.value} {...h} index={i} />
        ))}
      </div>
    </section>
  )
}
