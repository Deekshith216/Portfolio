import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'
import { experience, type ExperienceEntry } from '../../data/experience.ts'

function ExperienceRow({ item }: { item: ExperienceEntry }) {
  const [ref, inView] = useReveal<HTMLElement>()
  const current = item.when.includes('Present')

  return (
    <article ref={ref} className={`xr ${revealClass(inView)}`}>
      <div>
        {current && (
          <div className="now">
            <span className="pdot" />
            Current
          </div>
        )}
        <div className="xdate mono">{item.when}</div>
      </div>
      <div>
        <h3 className="xt">{item.role}</h3>
        <p className="xco">
          {item.company} · {item.location}
        </p>
        {item.description && <p className="xsum">{item.description}</p>}
        {item.bullets && (
          <ul className="bl">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {item.tech && (
          <div className="tags">
            {item.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHeading eyebrow="Experience" title="Where I've been building." />
        <div className="xwrap">
          {experience.map((item) => (
            <ExperienceRow key={item.role + item.company} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
