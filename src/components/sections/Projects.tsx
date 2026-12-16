import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'
import { projects, type Project } from '../../data/projects.ts'

function spanFor(index: number) {
  if (index === 0) return 7
  if (index === 1) return 5
  return 12
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [ref, inView] = useReveal<HTMLElement>()
  const span = spanFor(index)

  return (
    <article
      ref={ref}
      className={`card pc ${revealClass(inView)}`}
      style={{ gridColumn: `span ${span}`, minHeight: span === 12 ? 0 : undefined }}
    >
      <span className="pn" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="pk">{project.category}</span>
      <h3 className="pt" style={span === 12 ? { maxWidth: '16em' } : undefined}>
        {project.title}
      </h3>
      <p className="pd" style={span === 12 ? { maxWidth: '40em' } : undefined}>
        {project.description}
      </p>

      {project.features.length > 0 && (
        <ul className="flist">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}

      <div className="pf2">
        <div className="tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        {(project.viewUrl || project.githubUrl) && (
          <div className="plinks">
            {project.viewUrl && (
              <a className="btn btn-pri btn-sm" href={project.viewUrl} target="_blank" rel="noopener">
                View project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            )}
            {project.githubUrl && (
              <a className="btn btn-ghost btn-sm" href={project.githubUrl} target="_blank" rel="noopener">
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHeading eyebrow="Projects" title="Things I've actually built." />
        <div className="pg">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
