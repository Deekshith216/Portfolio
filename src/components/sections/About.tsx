import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import { personal } from '../../data/personal.ts'

const STATS = [
  { value: '2+ years', label: 'Software engineering experience', hl: true },
  { value: 'AI + Automation', label: 'Core engineering focus' },
  { value: 'Cloud systems', label: 'AWS & DigitalOcean' },
  { value: 'Backend workflows', label: 'APIs & database integrations' },
]

function Stat({ value, label, hl }: { value: string; label: string; hl?: boolean }) {
  const [ref, inView] = useReveal()
  return (
    <div ref={ref} className={`stat${hl ? ' hl' : ''} ${revealClass(inView)}`}>
      <span className="sv">{value}</span>
      <span className="sl">{label}</span>
    </div>
  )
}

export default function About() {
  const [ebRef, ebInView] = useReveal<HTMLDivElement>()
  const [copyRef, copyInView] = useReveal<HTMLDivElement>()
  const [figureRef, figureInView] = useReveal<HTMLElement>()

  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div ref={ebRef} className={`eb ${revealClass(ebInView)}`}>
          About me
        </div>
        <div className="abgrid">
          <div ref={copyRef} className={revealClass(copyInView)}>
            <h2 className="h2">Engineer focused on practical AI systems.</h2>
            <div className="abp">
              <p>
                I'm a Software Engineer with experience building AI-powered applications, automation workflows, and
                backend systems using Python. I spend most of my time developing and integrating Generative AI
                solutions, LLM-based applications, APIs, and cloud-hosted services.
              </p>
              <p>
                Day to day, that means hands-on work with Docker, Supabase, AWS SES, and DigitalOcean, building
                automation pipelines, wiring up system integrations, and handling deployment and validation for
                AI-driven platforms.
              </p>
              <p>
                I'm drawn to the problems where AI meets real infrastructure: scalable AI systems, agent workflows,
                and data-driven applications that actually need to run reliably in production, not just in a demo.
              </p>
            </div>
          </div>
          <figure ref={figureRef} className={`ptr ${revealClass(figureInView)}`}>
            <img src={`${import.meta.env.BASE_URL}profile.png`} alt={`Portrait of ${personal.name}`} loading="lazy" />
            <figcaption className="loc">
              <span className="pdot" />
              {personal.location}
            </figcaption>
          </figure>
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <Stat key={s.value} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
