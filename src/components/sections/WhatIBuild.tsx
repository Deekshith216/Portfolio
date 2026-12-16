import { motion } from 'framer-motion'
import { Bot, Server, Workflow, Cloud } from 'lucide-react'
import { useCardEffects } from '../../hooks/useCardEffects.ts'
import SectionHeading from '../ui/SectionHeading.tsx'

const AREAS = [
  {
    num: '01',
    icon: Bot,
    title: 'AI Applications',
    description: 'LLM-powered applications, AI workflows, prompt engineering, and intelligent automation.',
  },
  {
    num: '02',
    icon: Server,
    title: 'Backend Systems',
    description: 'APIs, databases, integrations, cloud-hosted backend services, and automation workflows.',
  },
  {
    num: '03',
    icon: Workflow,
    title: 'Automation',
    description: 'Python automation, browser automation, communication workflows, and operational automation.',
  },
  {
    num: '04',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Dockerized applications, Linux environments, AWS services, DigitalOcean deployments, and production troubleshooting.',
  },
]

function AreaCard({
  num,
  icon: Icon,
  title,
  description,
  index,
}: {
  num: string
  icon: typeof Bot
  title: string
  description: string
  index: number
}) {
  const { ref, reveal, onMouseMove, onMouseLeave, rotateX, rotateY } = useCardEffects({
    delay: (index % 2) * 0.08,
    tilt: true,
  })
  return (
    <motion.div
      ref={ref}
      {...reveal}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      className="spotlight group relative rounded-xl border border-border bg-surface/60 p-7 backdrop-blur-sm transition-colors hover:border-accent/50"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-accent transition-transform duration-300 group-hover:scale-110">
          <Icon size={18} />
        </span>
        <span className="font-mono text-3xl font-bold text-border transition-colors group-hover:text-accent/20">{num}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
    </motion.div>
  )
}

export default function WhatIBuild() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="What I Build" title="Four areas I" accent="focus my work on." />
      <div className="mt-10 grid gap-5 [perspective:1500px] sm:grid-cols-2 lg:grid-cols-4">
        {AREAS.map((a, i) => (
          <AreaCard key={a.num} {...a} index={i} />
        ))}
      </div>
    </section>
  )
}
