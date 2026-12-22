import { useState } from 'react'
import { Button, Input, Switch, brands } from 'design-system-base'
import { PageHeader, SectionTitle } from '../docs/ui'

const samples = [
  ['deboss', 'Blind deboss', 'Imprint'],
  ['emboss', 'Blind emboss', 'Aa'],
  ['elevate', 'Soft elevation', ''],
  ['recess', 'Recessed surface', ''],
  ['grain', 'Microtexture', ''],
]
export function Materials() {
  const [text, setText] = useState('Christmas card')
  const [sound, setSound] = useState(true)
  return (
    <>
      <PageHeader
        title={brands['quiet-luxury']}
        lead="Keep the paper grain consistent. Pearl rim gives cards a soft upper-left highlight and a shadow below and to the right. Show depth with grain, edges and shadows. Reserve the faint pressed finish for marks and ornaments. Keep labels and actions in high contrast."
      />
      <section className="ql-sheet">
        <div className="ql-proof ql-elevate">
          <span className="ql-editorial ql-deboss">{brands['quiet-luxury']}</span>
        </div>
        <div className="ql-palette">
          {['porcelain', 'chalk', 'limestone', 'fog', 'pewter', 'graphite', 'carbon'].map((t) => (
            <div key={t}>
              <div style={{ background: 'var(--' + t + ')' }} />
              {t}
            </div>
          ))}
        </div>
        <SectionTitle>Material treatments</SectionTitle>
        <div className="ql-samples">
          {samples.map(([id, name, mark]) => (
            <div key={id}>
              <div className="ql-sample">
                <span className={'ql-' + id}>{mark}</span>
              </div>
              {name}
              <code>.ql-{id}</code>
            </div>
          ))}
        </div>
      </section>
      <SectionTitle>Compare brands</SectionTitle>
      <div className="ds-pair">
        {Object.entries(brands).filter(([key]) => key !== 'aero').map(([value, label]) => (
          <section key={value} data-brand={value}>
            <h3>{label}</h3>
            <Input aria-label={'Title in ' + label} value={text} onChange={(e) => setText(e.target.value)} />
            <Switch checked={sound} label="Sound" onChange={setSound} />
            <div>
              <Button onClick={() => setText('')}>Clear</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setText('Christmas card')
                  setSound(true)
                }}
              >
                Reset example
              </Button>
            </div>
          </section>
        ))}
      </div>
      <p className="ds-lead">
        Edit either example to update both. Use the Brand dropdown to change the documentation. Set{' '}
        <code>data-brand="quiet-luxury"</code> on your app and use <code>.ql-editorial</code> for serif display type.
      </p>
    </>
  )
}
