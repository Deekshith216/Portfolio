import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Sparkles, Cpu, Workflow } from 'lucide-react'
import { useCardEffects } from '../../hooks/useCardEffects.ts'
import SectionHeading from '../ui/SectionHeading.tsx'
import Magnetic from '../ui/Magnetic.tsx'
import { projects, type Project } from '../../data/projects.ts'

const CATEGORY_ICONS = [Sparkles, Cpu, Workflow]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, reveal, onMouseMove, onMouseLeave, rotateX, rotateY } = useCardEffects<HTMLElement>({
    delay: (index % 2) * 0.08,
    tilt: true,
  })
  const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]

  return (
    <motion.article
      ref={ref}
      {...reveal}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="spotlight spotlight-border group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-sm transition-colors hover:border-accent/50 md:p-8"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-accent-2 transition-transform duration-300 group-hover:scale-110 group-hover:text-accent">
          <Icon size={15} />
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-2">{project.category}</span>
      </div>
      <h3 className="mt-3 text-2xl font-bold text-ink">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{project.description}</p>

      {project.features.length > 0 && (
        <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-ink-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {f}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-border bg-surface-2/70 px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            {t}
          </span>
        ))}
      </div>

      {(project.viewUrl || project.githubUrl) && (
        <div className="mt-7 flex flex-wrap gap-3">
          {project.viewUrl && (
            <Magnetic strength={0.3}>
              <a
                href={project.viewUrl}
                target="_blank"
                rel="noopener"
                className="shine inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                View Project
                <ArrowUpRight size={15} />
              </a>
            </Magnetic>
          )}
          {project.githubUrl && (
            <Magnetic strength={0.3}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener"
                className="shine inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
              >
                <Github size={15} />
                GitHub
              </a>
            </Magnetic>
          )}
        </div>
      )}
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-8">
      <SectionHeading eyebrow="Projects" title="Things I've" accent="actually built." />

      <div className="mt-10 grid gap-6 [perspective:1500px] lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
