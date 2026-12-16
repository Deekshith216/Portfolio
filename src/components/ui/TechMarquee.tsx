import { skillGroups } from '../../data/skills.ts'

const TECHS = Array.from(new Set(skillGroups.flatMap((g) => g.items)))

export default function TechMarquee() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-border/60 bg-surface/30 py-5 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee-track gap-10">
        {[...TECHS, ...TECHS].map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-sm uppercase tracking-[0.2em] text-ink-dim transition-colors hover:text-accent-2"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
