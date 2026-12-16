import { useState } from 'react'
import { Slider, ControlField, Dropdown } from 'design-system-base'
import { Example, PageHeader } from '../docs/ui'

export function SliderPage() {
  const [width, setWidth] = useState(12)
  const [tool, setTool] = useState('brush')
  return <>
    <PageHeader title="Slider" lead="Adjust a numeric value by dragging or using the arrow keys. Home and End jump to the limits." />
    <Example title="Stroke width" code={'<Slider label="Width" min={1} max={65} unit="px" value={width} onChange={setWidth} />'}>
      <div style={{width: 180}}>
        <Slider label="Width" min={1} max={65} unit="px" value={width} onChange={setWidth} />
      </div>
    </Example>
    <Example title="ControlField pairs a caption with a control" code={'<ControlField label="Tool"><Dropdown label="Tool" value={tool} options={{brush: "Brush", pen: "Pen"}} onChange={setTool} /></ControlField>'}>
      <div style={{width: 180}}>
        <ControlField label="Tool"><Dropdown label="Tool" value={tool} options={{brush: 'Brush', pen: 'Pen'}} onChange={setTool} /></ControlField>
      </div>
    </Example>
  </>
}
