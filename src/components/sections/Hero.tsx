import { useRef, type CSSProperties } from 'react'
import { personal } from '../../data/personal.ts'
import Terminal from '../ui/Terminal.tsx'

const WORDS: { text: string; highlight?: boolean; nowrap?: boolean }[] = [
  { text: 'Building' },
  { text: 'AI-powered', highlight: true, nowrap: true },
  { text: 'applications' },
  { text: '&' },
  { text: 'automation' },
  { text: 'systems' },
]

const iVar = (i: number) => ({ '--i': i }) as CSSProperties
const dVar = (d: string) => ({ '--d': d }) as CSSProperties

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMove}
      style={{ marginTop: -80, paddingTop: 80 }}
    >
      <div className="bgdots" aria-hidden="true" />
      <div
        className="glow"
        aria-hidden="true"
        style={{ background: 'radial-gradient(560px circle at var(--mx, 50%) var(--my, 30%), rgba(200,246,60,0.14), transparent 65%)' }}
      />
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />

      <div className="wrap herogrid">
        <div>
          <div className="pill fd" style={dVar('.1s')}>
            <span className="pdot" />
            Open to AI &amp; Software Engineering opportunities
          </div>

          <h1 className="h1 df">
            {WORDS.map((w, i) => (
              <span key={w.text} className={`w${w.nowrap ? ' nb' : ''}`} style={iVar(i)}>
                <span className={w.highlight ? 'hlw' : undefined}>{w.text}</span>
              </span>
            ))}
          </h1>

          <p className="lead fd" style={dVar('.7s')}>
            Software Engineer focused on Generative AI, LLM applications, Python automation, backend systems, and
            cloud-hosted solutions.
          </p>

          <div className="ctas fd" style={dVar('.85s')}>
            <a className="btn btn-pri" href="#projects">
              View projects
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn btn-ghost" href={personal.github} target="_blank" rel="noopener">
              GitHub
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <a className="btn btn-ghost" href={personal.linkedin} target="_blank" rel="noopener">
              LinkedIn
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hr fd" style={dVar('.5s')}>
          <Terminal />
          <div className="badge" aria-hidden="true">
            <svg className="ring" viewBox="0 0 148 148" width="148" height="148">
              <defs>
                <path id="hero-circ" d="M74,74 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
              </defs>
              <text fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="2" fill="#EEF0E6">
                <textPath href="#hero-circ" textLength={346} lengthAdjust="spacing">
                  OPEN TO AI &amp; SOFTWARE ROLES • AVAILABLE •
                </textPath>
              </text>
            </svg>
            <span className="bcore">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="wrap cue mono" aria-hidden="true">
        <i />
        Scroll
      </div>
    </section>
  )
}
