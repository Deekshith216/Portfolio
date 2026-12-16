import { skillGroups } from '../../data/skills.ts'

const ALL = skillGroups.flatMap((g) => g.items)
const MID = Math.ceil(ALL.length / 2)
const ROW_A = [...ALL.slice(0, MID), ...ALL.slice(0, MID)]
const ROW_B = [...ALL.slice(MID), ...ALL.slice(MID)]

export default function Marquee() {
  return (
    <div className="mqw" aria-label="Technologies I work with">
      <div className="mqr">
        <div className="mq">
          {ROW_A.map((t, i) => (
            <span key={`${t}-${i}`} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mqr">
        <div className="mq rev">
          {ROW_B.map((t, i) => (
            <span key={`${t}-${i}`} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
