import { useState } from 'react'
import { Button, Card, Dropdown, Input } from 'design-system-base'
import { PageHeader, SectionTitle, Swatch, SwatchGrid } from '../docs/ui'

const COLORS: { group: string; tokens: [string, string][] }[] = [
  {
    group: 'Surfaces',
    tokens: [
      ['--bg-well', 'Well'],
      ['--bg-canvas', 'Canvas'],
      ['--bg-surface', 'Surface'],
      ['--bg-raised', 'Raised'],
      ['--bg-hover', 'Hover'],
      ['--bg-selected', 'Selected'],
    ],
  },
  {
    group: 'Text',
    tokens: [
      ['--text-primary', 'Primary'],
      ['--text-secondary', 'Secondary'],
      ['--text-tertiary', 'Tertiary'],
      ['--text-on-accent', 'On accent'],
    ],
  },
  {
    group: 'Icons',
    tokens: [
      ['--icon-default', 'Icon'],
      ['--icon-faint', 'Icon faint'],
    ],
  },
  {
    group: 'Accent',
    tokens: [
      ['--accent', 'Accent'],
      ['--accent-hover', 'Accent hover'],
      ['--accent-soft', 'Accent soft'],
      ['--accent-text', 'Accent text'],
      ['--focus-ring', 'Focus ring'],
    ],
  },
  {
    group: 'Borders',
    tokens: [
      ['--border-faint', 'Faint'],
      ['--border-default', 'Default'],
      ['--border-strong', 'Strong'],
    ],
  },
  {
    group: 'Status',
    tokens: [
      ['--status-backlog', 'Backlog'],
      ['--status-todo', 'Todo'],
      ['--status-progress', 'In Progress'],
      ['--status-done', 'Done'],
      ['--status-canceled', 'Canceled'],
      ['--danger', 'Danger'],
      ['--warning', 'Urgent'],
    ],
  },
  {
    group: 'Labels',
    tokens: [
      ['--label-red', 'Red'],
      ['--label-orange', 'Orange'],
      ['--label-yellow', 'Yellow'],
      ['--label-green', 'Green'],
      ['--label-teal', 'Teal'],
      ['--label-blue', 'Blue'],
      ['--label-indigo', 'Indigo'],
      ['--label-purple', 'Purple'],
      ['--label-gray', 'Gray'],
    ],
  },
]

export function Colors({ aero = false }: { aero?: boolean }) {
  return (
    <>
      <PageHeader title="Colors" lead={aero ? "Cool neutrals and blue glass. Click a card to copy its token." : "Warm-neutral grays in one family. Black is the primary, near-white in dark. Color is kept for status marks, danger and labels. Click a card to copy its token."} />
      {COLORS.map((g) => (
        <section key={g.group} className="ds-block">
          <SectionTitle>{g.group}</SectionTitle>
          <SwatchGrid>
            {g.tokens.map(([token, name]) => (
              <Swatch key={token} token={token} name={name} />
            ))}
          </SwatchGrid>
        </section>
      ))}
    </>
  )
}

const RADII: [string, string, string, number?, number?][] = [
  ['--radius-detail', 'Detail', 'Checkboxes, badges, keys and inline code', 4, 3],
  ['--radius-control', 'Control', 'Buttons, inputs, dropdowns, tabs and interactive rows', 8, 5],
  ['--radius-surface', 'Surface', 'Cards, menus, popovers and tooltips', 12, 9],
  ['--radius-overlay', 'Overlay', 'Dialogs and sheets', 16, 13],
  ['--radius-full', 'Full', 'Circles and pills · Avatars, switches and status dots'],
]

const PRIORITIES = [
  ['Intrinsic shape', 'Circles and pills retain their intended shape.'],
  ['Adjacency', 'Related controls placed alongside each other share a radius.'],
  ['Nesting', 'Closely nested surfaces use concentric corners.'],
  ['Component family', 'Otherwise, use the family’s default radius.'],
]

const intervals = { daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly' }

export function Radius({ aero = false }: { aero?: boolean }) {
  const surface = aero ? 9 : 12
  const [name, setName] = useState('Team report')
  const [frequency, setFrequency] = useState<keyof typeof intervals>('weekly')
  return (
    <>
      <PageHeader title="Radius" lead="Choose corners by looking at what sits beside and inside a component. A small change in height shouldn’t change the shape of a control." />
      <section className="ds-block">
        <SectionTitle>Which rule wins?</SectionTitle>
        <p className="ds-prose">Start at the top. When two rules conflict, the higher priority wins.</p>
        <table className="ds-radius-rules">
          <thead><tr><th>Priority</th><th>Rule</th></tr></thead>
          <tbody>
            {PRIORITIES.map(([rule, explanation], i) => (
              <tr key={rule}>
                <td>{i + 1}</td>
                <td><strong>{rule}.</strong> {explanation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="ds-block">
        <SectionTitle>Spatial relationships</SectionTitle>
        <p className="ds-prose">
          {aero ? 'Aero uses 5px corners across the field, trigger and button. A soft inner edge distinguishes the text field from the glossy controls.' : <>The field, dropdown trigger and button share an 8px starting point. In Quiet Luxury, the inset shadow
          makes corners look tighter. Add 2px to permanent recesses so fields use 10px and tab trays use 14px.
          Keep the same soft inset when focused. Switches stay pill-shaped, and a button keeps its radius during a press.</>}
        </p>
        <p className="ds-prose">
          Open the dropdown to compare the menus. Quiet Luxury uses an 8px popover with 4px rows.
          No Brand uses a 12px popover with 8px rows. Aero uses a 9px popover with 5px rows. All three leave a 4px inset.
        </p>
        <Card className="ds-radius-row" padding="lg">
          <Input aria-label="Report name" value={name} onChange={e => setName(e.target.value)} />
          <Dropdown label="Frequency" options={intervals} value={frequency} onChange={setFrequency} />
          <Button onClick={() => { setName('Team report'); setFrequency('weekly') }}>Reset</Button>
        </Card>
      </section>
      <section className="ds-block">
        <SectionTitle>Nested corners</SectionTitle>
        <p className="ds-prose">
          When two edges closely follow each other, subtract the inset from the outer radius.
        </p>
        <div className="ds-nested">
          {[4, 6, 8].map(inset => (
            <div key={inset} className="ds-nested__parent" style={{ padding: inset }}>
              <div className="ds-nested__child" style={{ borderRadius: `calc(var(--radius-surface) - ${inset}px)` }}>
                {surface}px − {inset}px inset = {surface - inset}px
              </div>
            </div>
          ))}
        </div>
        <p className="ds-prose">
          If the inset reaches the outer radius, the corners no longer share a center.
          The controls in the padded card above keep their family radius.
          For a tighter fit around a row of controls, adjust the container or padding so the controls still match.
        </p>
      </section>
      <section className="ds-block">
        <SectionTitle>Component families</SectionTitle>
        <p className="ds-prose">Use the same token across sizes and brands. Click a card to copy it.</p>
        <SwatchGrid>
          {RADII.map(([token, name, use, baseSize, aeroSize]) => (
            <Swatch key={token} token={token} name={name} value={baseSize ? `${aero ? aeroSize : baseSize}px · ${use}` : use}>
              <span className="ds-radius-demo" style={{ borderRadius: `var(${token})` }} />
            </Swatch>
          ))}
        </SwatchGrid>
      </section>
    </>
  )
}

const SHADOWS: [string, string, string][] = [
  ['--shadow-low', 'Low', 'Cards and secondary buttons, with a border'],
  ['--shadow-medium', 'Medium', 'Menus, tooltips and popovers'],
  ['--shadow-high', 'High', 'Dialogs and the command menu'],
]

export function Shadows() {
  return (
    <>
      <PageHeader title="Shadows" lead="Depth is mostly a lighter surface. Shadows are for things that float. Click a card to copy its token." />
      <SwatchGrid>
        {SHADOWS.map(([token, name, use]) => (
          <Swatch key={token} token={token} name={name} value={use}>
            <span className="ds-shadow-demo">
              <Card elevation="flat" padding="none" className="ds-shadow-card" style={{ boxShadow: `var(${token})`, borderColor: token === '--shadow-low' ? undefined : 'transparent' }} />
            </span>
          </Swatch>
        ))}
      </SwatchGrid>
    </>
  )
}
