import type { CSSProperties } from 'react'
import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'

const STEPS = ['Idea', 'Design', 'Build', 'Integrate', 'Validate', 'Deploy', 'Monitor']

const iVar = (i: number) => ({ '--i': i }) as CSSProperties

export default function EngineeringApproach() {
  const [flowRef, flowInView] = useReveal<HTMLDivElement>()
  const [noteRef, noteInView] = useReveal<HTMLParagraphElement>()

  return (
    <section id="approach" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHeading eyebrow="Engineering approach" title="How I get from idea to production." />
        <div ref={flowRef} className={`flow ${revealClass(flowInView)}`}>
          <span className="fpk" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <div key={step} className="st">
              <span className="dot mono" style={iVar(i)}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="stl">{step}</span>
            </div>
          ))}
        </div>
        <p ref={noteRef} className={`apnote ${revealClass(noteInView)}`}>
          I focus on building practical systems that are reliable, maintainable, and useful in real-world
          environments.
        </p>
      </div>
    </section>
  )
}
