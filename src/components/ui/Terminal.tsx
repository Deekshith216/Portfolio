import type { CSSProperties } from 'react'

const dVar = (d: string) => ({ '--d': d }) as CSSProperties

export default function Terminal() {
  return (
    <div className="term" aria-hidden="true">
      <div className="tbar mono">
        <i style={{ background: '#C8F63C' }} />
        <i style={{ background: '#FF8F5E' }} />
        <i style={{ background: '#5B6055' }} />
        <span>build_ai_system.py</span>
      </div>
      <div className="tbody mono">
        <span className="tl" style={dVar('1s')}>
          <b>$</b> python build_ai_system.py
        </span>
        <span className="tl" style={dVar('2.2s')}>
          <em>→</em> llm pipeline ...... ready
        </span>
        <span className="tl" style={dVar('3.3s')}>
          <em>→</em> supabase ......... connected
        </span>
        <span className="tl" style={dVar('4.4s')}>
          <em>→</em> playwright ........ passed
        </span>
        <span className="tl" style={dVar('5.5s')}>
          <b>✓</b> shipped to production <span className="caret" />
        </span>
      </div>
    </div>
  )
}
