import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'

const AREAS = [
  {
    num: '01',
    title: 'AI Applications',
    description: 'LLM-powered applications, AI workflows, prompt engineering, and intelligent automation.',
  },
  {
    num: '02',
    title: 'Backend Systems',
    description: 'APIs, databases, integrations, cloud-hosted backend services, and automation workflows.',
  },
  {
    num: '03',
    title: 'Automation',
    description: 'Python automation, browser automation, communication workflows, and operational automation.',
  },
  {
    num: '04',
    title: 'Cloud & DevOps',
    description:
      'Dockerized applications, Linux environments, AWS services, DigitalOcean deployments, and production troubleshooting.',
  },
]

function Row({ num, title, description }: { num: string; title: string; description: string }) {
  const [ref, inView] = useReveal()
  return (
    <div ref={ref} className={`br ${revealClass(inView)}`}>
      <span className="bi">{num}</span>
      <h3 className="bt">{title}</h3>
      <p className="bd">{description}</p>
    </div>
  )
}

export default function WhatIBuild() {
  return (
    <section id="build" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHeading eyebrow="What I build" title="Four areas I focus my work on." />
        <div className="bwrap">
          {AREAS.map((a) => (
            <Row key={a.num} {...a} />
          ))}
        </div>
      </div>
    </section>
  )
}
