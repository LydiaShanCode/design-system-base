import { Button } from 'design-system-base'
import { SurfacePlayground } from './SurfacePlayground'
import { useState, type ReactNode } from 'react'
import { Slider } from 'design-system-base'

const stock = new URL('../../../src/brands/quiet-luxury/warm-stock.svg', import.meta.url).href

export function SurfaceStack() {
  const [spread, setSpread] = useState(100)
  const t = spread / 100
  // Orthographic projection. At zero the same planes form a front view.
  function plane(x: number, y: number, z: number, w: number, h: number, content: ReactNode, fill = 'var(--surface-body)') {
    const a = 1.36 - 0.44*t, b = -0.22*t, c = 0.46*t, d = 1.36 - 0.83*t
    const left = 80 - 60*t + a*x + c*y
    const top = 28 + 282*t + b*x + d*y - z*t
    const r = h < 40 ? 7 : 12
    return <g transform={`matrix(${a} ${b} ${c} ${d} ${left} ${top})`}>
      <rect width={w} height={h} rx={r} y="3" fill="var(--border-strong)" className="ql-stack-shadow" />
      <rect width={w} height={h} rx={r} fill={fill} stroke="var(--ql-rim)" />
      <rect width={w} height={h} rx={r} fill="url(#stack-grain)" />
      {content}
    </g>
  }
  return <section className="ds-block ql-stack">
    <div className="dash-launch">
      <Button onClick={() => { window.location.hash = '/letterpress/dashboard' }}>Dashboard playground</Button>
      <SurfacePlayground />
    </div>
    <svg viewBox="0 0 704 458" role="img" aria-label="Exploded view of Letterpress. The base carries navigation. The body supports a card with an inset field, a raised button and a floating menu.">
      <defs>
        <pattern id="stack-grain" width="304" height="304" patternUnits="userSpaceOnUse">
          <image href={stock} width="304" height="304" />
        </pattern>
      </defs>
      {plane(0, 0, 0, 400, 304 - 64*t, <>
        <text x="12" y="27" fontWeight="600">Letterpress</text>
        <rect x="7" y="92" width="91" height="24" rx="6" fill="var(--surface-depressed)" />
        {['Overview', 'Colors', 'Elevation', 'Radius', 'Shadows'].map((s,i) =>
          <text key={s} x="14" y={56+i*26}>{s}</text>)}
      </>, 'var(--surface-base)')}
      {plane(104, 8, 82, 288, 288 - 64*t, <text opacity={Math.max(0, 1 - 2*t)} x="16" y="38" fontFamily="var(--font-editorial)" fontSize="26">Surface elevation</text>)}
      {plane(120, 70, 165, 256, 138, <>
        <text x="16" y="28" fontWeight="600" fontSize="16">Team report</text>
        <text x="16" y="62">Frequency</text>
        <rect x="15" y="80" width="145" height="32" rx="9" fill="var(--surface-recessed)" stroke="var(--border-strong)" />
        <text x="26" y="101">Weekly</text><path d="M138 94l5 5 5-5" fill="none" stroke="currentColor" />
      </>, 'var(--surface-card)')}
      {plane(294, 150, 235, 68, 32, <text x="34" y="21" textAnchor="middle" fill="var(--text-on-accent)">Reset</text>, 'var(--accent)')}
      {plane(135, 186, 324, 145, 98, <>
        <rect x="4" y="34" width="137" height="30" rx="6" fill="var(--bg-selected)" />
        {['Daily','Weekly','Monthly'].map((s,i) => <text key={s} x="11" y={23+i*31}>{s}</text>)}
        <path d="M119 49l4 4 8-9" stroke="currentColor" fill="none" strokeWidth="2" />
      </>, 'var(--surface-floating)')}
      <g opacity={Math.max(0, 12*t-11)}>
        {([
          [392, 42, 'Menu', 'Floats over content'],
          [437, 98, 'Button', 'Lifts to invite a press'],
          [457, 153, 'Card', 'Groups the controls'],
          [478, 254, 'Main body', 'Holds the workspace'],
          [489, 343, 'Base + nav', 'Supports the body'],
          [222, 201, 'Field', 'Set into the card'],
        ] as const).map(([x,y,title,detail]) => {
          const left = title === 'Field'
          const tx = left ? 5 : 524
          return <g key={title}>
            <path d={`M${x} ${y} H${left ? 132 : 512}`} stroke="currentColor" opacity=".55" />
            <circle cx={x} cy={y} r="3" fill="currentColor" />
            <text x={tx} y={y+4} fontWeight="600" className="ql-stack-label">{title}</text>
            <text x={tx} y={y+22} fill="var(--text-secondary)" className="ql-stack-detail">{detail}</text>
          </g>
        })}
      </g>
    </svg>
    <Slider label="Layer separation" value={spread} unit="%" onChange={setSpread} />
    <p className="ds-prose">Slide to 0% to assemble the page. The gaps exaggerate depth. Shadows give the body and cards lift without changing their CSS stacking order. In the same stacking context, a tooltip (<code>z-index: 60</code>) appears above a menu (<code>z-index: 50</code>).</p>
  </section>
}
