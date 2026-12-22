import { ListRules, RuleImage } from './ListRules'
import { ChevronRight } from 'lucide-react'
import { SurfaceStack } from './SurfaceStack'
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

const PAPER: [string, string][] = [
  ['--surface-base', 'Base and navigation'],
  ['--surface-body', 'Main body'],
  ['--surface-card', 'Raised card'],
  ['--surface-recessed', 'Recessed field'],
  ['--surface-floating', 'Floating menu'],
  ['--surface-depressed', 'Active navigation'],
]

export function Colors({ aero = false, letterpress = false }: { aero?: boolean; letterpress?: boolean }) {
  return (
    <>
      <PageHeader title="Colors" lead={aero ? "Cool neutrals and blue glass. Click a card to copy its token." : "Warm-neutral grays in one family. Black is the primary, near-white in dark. Color is kept for status marks, danger and labels. Click a card to copy its token."} />
      {COLORS.map((g) => (
        <section key={g.group} className="ds-block">
          <SectionTitle>{g.group}</SectionTitle>
          <SwatchGrid>
            {letterpress && g.group === 'Surfaces' && PAPER.map(([token, name]) => (
              <Swatch key={token} token={token} name={name} />
            ))}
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
        <SectionTitle>Keep dividers straight</SectionTitle>
        <p className="ds-prose">
          Dividers separate rows. Rounded corners give a surface its shape. A bottom border on a rounded
          button curves at both ends and can make each row look like a separate card.
          Draw a straight line between rows with a separate element or pseudo-element.
          Align it with the content and let the rounded selection replace the lines on either side.
        </p>
        <RuleImage index={6} />
      </section>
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
          {aero ? 'Aero uses 5px corners across the field, trigger and button. A soft inner edge distinguishes the text field from the glossy controls.' : <>The field, dropdown trigger and button share an 8px starting point. In Letterpress, the inset shadow
          makes corners look tighter. Add 2px to permanent recesses so fields use 10px and tab trays use 14px.
          Keep the same soft inset when focused. Switches stay pill-shaped, and a button keeps its radius during a press.</>}
        </p>
        <p className="ds-prose">
          Open the dropdown to compare the menus. Letterpress uses an 8px popover with 4px rows.
          Base uses a 12px popover with 8px rows. Aero uses a 9px popover with 5px rows. All three leave a 4px inset.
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

export function Shadows({ letterpress = false }: { letterpress?: boolean }) {
  return (
    <>
      <PageHeader title="Shadows" lead={letterpress ? "Light comes from the upper left. Wider shadows suggest more distance from the paper. Click a card to copy its token." : "Depth is mostly a lighter surface. Shadows are for things that float. Click a card to copy its token."} />
      <SwatchGrid>
        {SHADOWS.map(([token, name, use]) => (
          <Swatch key={token} token={token} name={name} value={letterpress && token === '--shadow-low' ? 'Raised cards and buttons' : use}>
            <span className="ds-shadow-demo">
              <Card elevation="flat" padding="none" className="ds-shadow-card" style={{ boxShadow: `var(${token})`, borderColor: token === '--shadow-low' ? undefined : 'transparent' }} />
            </span>
          </Swatch>
        ))}
      </SwatchGrid>
    </>
  )
}

function SurfacePhilosophy() {
  const [open, setOpen] = useState(false)
  return (
    <Card className="ql-philosophy" elevation="flat" padding="none">
      <Button
        variant="ghost"
        aria-expanded={open}
        aria-controls="surface-principles"
        onClick={() => setOpen(value => !value)}
        trailing={<ChevronRight aria-hidden="true" className="ds-disclose__chev" data-open={open || undefined} />}
      >
        Surface philosophy
      </Button>
      <div id="surface-principles" hidden={!open}>
        <p><strong>Elevation and emphasis are different.</strong> A recessed field can be the first thing you notice on a page full of raised cards. Judge each surface alongside its neighbors.</p>
        <dl>
          <dt>Hierarchy</dt><dd>Where should the eye land first?</dd>
          <dt>Belonging</dt><dd>Which elements should read as one group?</dd>
          <dt>Interactivity</dt><dd>What can someone press, open or write in?</dd>
        </dl>
        <h3>Borrow from paper</h3>
        <p>A sheet of paper sits above a desk. A rectangle printed on the sheet groups information. A sticker or business card adds a layer. A form box feels recessed because you write <em>in</em> it. A button rises because you press <em>on</em> it.</p>
        <h3>Let the context decide</h3>
        <p>A fine border might be enough to group a demo with its specifications. If that same demo is the focus of a lesson, raising the whole group can help people find it. In the sidebar, a pressed impression draws attention to the current page.</p>
        <p>Step back and scan the screen. Can you find what you need, see what belongs together and tell what to do next? Soften any surface that competes for attention.</p>
      </div>
    </Card>
  )
}

export function SurfaceElevation() {
  const [frequency, setFrequency] = useState<keyof typeof intervals>('weekly')
  const [title, setTitle] = useState('Team report')
  return (
    <>
      <PageHeader title="Surface elevation" lead="Choose depth in context. Use light, shadow and edges to help people quickly find what matters, see what belongs together and recognize what they can do." />
      <SurfacePhilosophy />
      <ListRules />
      <SurfaceStack />
      <section className="ds-block">
        <SectionTitle>Surface tokens</SectionTitle>
        <p className="ds-prose">In light mode, Pearl rim cards use slightly darker paper than the workspace. A highlight and a soft shadow give them lift. Click a swatch to copy its token.</p>
        <SwatchGrid>
          {PAPER.map(([token, name]) => <Swatch key={token} token={token} name={name} />)}
        </SwatchGrid>
      </section>
      <section className="ds-block">
        <SectionTitle>Where does the surface sit?</SectionTitle>
        <div className="ql-elevations">
          {([
            ['flat', 'Flush', 'Navigation rests on the base sheet. A flat card groups content with a fine line and casts no shadow.'],
            ['low', 'Raised', 'The main body, cards and buttons stay attached to the sheet. Pearl rim catches light at the upper left and casts a soft shadow to the right.'],
            ['medium', 'Floating', 'Menus cover nearby content. A broader shadow falls across the surface underneath and shows the gap.'],
          ] as const).map(([level, label, description]) => (
            <div key={level}>
              <Card elevation={level} padding="lg"><strong>{label}</strong><code>elevation="{level}"</code></Card>
              <p className="ds-prose">{description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="ds-block">
        <SectionTitle>Depth inside a card</SectionTitle>
        <p className="ds-prose">The card becomes the local surface. A shadow along the inner top edge makes the fields look recessed. Open the menu to see it float over the card, or hold Reset to press the button down.</p>
        <Card className="ds-radius-row" padding="lg">
          <Input aria-label="Report title" value={title} onChange={e => setTitle(e.target.value)} />
          <Dropdown label="Frequency" options={intervals} value={frequency} onChange={setFrequency} />
          <Button variant="secondary" onClick={() => { setTitle('Team report'); setFrequency('weekly') }}>Reset</Button>
        </Card>
      </section>
    </>
  )
}
