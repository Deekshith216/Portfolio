import { useReveal, revealClass } from '../../hooks/useReveal.ts'
import SectionHeading from '../ui/SectionHeading.tsx'
import { skillGroups } from '../../data/skills.ts'

function SkillCard({ category, items, index }: { category: string; items: string[]; index: number }) {
  const [ref, inView] = useReveal()
  return (
    <div ref={ref} className={`card sc ${revealClass(inView)}`}>
      <h3>
        {category}
        <span>{String(index + 1).padStart(2, '0')}</span>
      </h3>
      <div className="tags">
        {items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to ship real systems."
          description="No percentages, just the stack I actually build with, day to day."
        />
        <div className="sg">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} category={group.category} items={group.items} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
