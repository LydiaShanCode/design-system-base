import { useState } from 'react'
import { Button, Dropdown, Switch, Tabs } from 'design-system-base'
import { PageHeader, SectionTitle, Specs } from '../docs/ui'
import './aero.css'

const scenes = { lagoon: 'Lagoon', dusk: 'Dusk', meadow: 'Meadow' }
const tints = { sky: 'Sky blue', mint: 'Sea glass', violet: 'Violet' }

export function AeroMaterials() {
  const [scene, setScene] = useState('lagoon')
  const [tint, setTint] = useState<keyof typeof tints>('sky')
  const [glass, setGlass] = useState(true)
  return (
    <>
      <PageHeader title="Aero" lead="Translucent window frames, polished controls and sky-blue selections. Change the backdrop to see how the glass picks up color." />
      <section className="ds-block">
        <div className="aero-scene" data-scene={scene}>
          <div className="aero-glass aero-window" data-tint={tint} data-solid={!glass || undefined}>
            <strong>Personalization</strong>
            <div className="aero-pane">
              <Tabs items={Object.entries(scenes).map(([value, label]) => ({ value, label }))} value={scene} onChange={setScene} />
              <Switch label="Transparent frame" checked={glass} onChange={setGlass} />
              <Dropdown label="Glass tint" value={tint} options={tints} onChange={setTint} />
              <Button variant="primary" onClick={() => { setScene('lagoon'); setGlass(true); setTint('sky') }}>Restore defaults</Button>
            </div>
          </div>
        </div>
      </section>
      <section className="ds-block">
        <SectionTitle>Materials</SectionTitle>
        <Specs rows={[
          ['Window glass', <>Use <code>.aero-glass</code> on the outer frame. Keep reading surfaces opaque so text stays clear over busy backgrounds.</>],
          ['Polished controls', 'A narrow reflection across the middle gives buttons a convex face. Fields use a recessed top edge.'],
          ['Selection', 'A blue highlight follows the selected item. A separate outline marks keyboard focus.'],
          ['Corners', 'Use 5px for controls and 9px for menus. The 4px inset keeps the selected row concentric.'],
        ]} />
      </section>
    </>
  )
}
