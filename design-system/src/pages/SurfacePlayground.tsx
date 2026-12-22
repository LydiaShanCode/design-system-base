import { useEffect, useRef, useState } from 'react'
import { Box, RotateCcw, X } from 'lucide-react'
import { Button, IconButton, Slider } from 'design-system-base'
import './SurfacePlayground.css'

const layers = [
  ['Base + nav', 'Flush', 'Navigation shares the base sheet. The current page presses into the sheet while hover stays flat.'],
  ['Main body', 'Raised', 'The workspace sits one step above navigation and becomes the reference for its contents.'],
  ['Card', 'Raised', 'A short shadow groups related controls. Pearl rim uses light and shadow to lift the card even when its face is darker than the workspace.'],
  ['Field', 'Recessed', 'The shadow falls inside the card. The field stays in place when its menu opens.'],
  ['Button', 'Pressable', 'A raised face invites a press. Its edge sinks into the card while pressed.'],
  ['Menu', 'Floating', 'The menu overlaps nearby content. Its CSS z-index of 50 orders it within its stacking context.'],
]
const initial = { yaw: -26, tilt: 62, gap: 102, zoom: 100, light: 0 }
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

export function SurfacePlayground() {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; id: number; yaw: number; tilt: number; moved: boolean }>()
  const [fit, setFit] = useState(1)
  const [view, setView] = useState(initial)
  const [selected, select] = useState(2)
  const [solo, setSolo] = useState(false)
  const [offsets, setOffsets] = useState(layers.map(() => 0))
  const { yaw, tilt, gap, zoom, light } = view
  const update = (patch: Partial<typeof initial>) => setView(v => ({ ...v, ...patch }))
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setFit(Math.min(width / 590, height / 660))
    })
    observer.observe(stage.current!)
    return () => observer.disconnect()
  }, [])
  function reset() {
    setView(initial)
    setOffsets(layers.map(() => 0))
    select(2)
    setSolo(false)
  }
  const faces = [
    <><strong>Letterpress</strong><span>Overview</span><span>Colors</span><b>Elevation</b><span>Radius</span><span>Shadows</span></>,
    <span style={{ opacity: solo ? 1 : clamp(1 - gap / 50, 0, 1) }}>Surface elevation</span>,
    <><strong>Team report</strong><span>Frequency</span></>,
    <>Weekly <span>⌄</span></>,
    <>Reset</>,
    <><span>Daily</span><b>Weekly　✓</b><span>Monthly</span></>,
  ]
  const depth = [0, 1, 2, 2, 3, 4]
  // Offset each isolated plane back to the center of the stage.
  const centers = [[0, 0], [-51, 0], [-52, 18], [-8, -12], [-137, -12], [-8, -80]]
  return <>
    <Button variant="primary" icon={<Box />} onClick={() => dialog.current?.showModal()}>Open 3D playground</Button>
    <dialog className="lp-lab" ref={dialog} aria-label="Surface playground">
      <header><strong>Surface playground</strong>
        <Button variant="ghost" icon={<RotateCcw />} onClick={reset}>Reset</Button>
        <IconButton label="Close playground" onClick={() => dialog.current?.close()}><X /></IconButton>
      </header>
      <div className="lp-stage" ref={stage} tabIndex={0} aria-label="Drag or use arrow keys to rotate the layers"
        onKeyDown={e => {
          if (!e.key.startsWith('Arrow')) return
          e.preventDefault()
          update({ yaw: yaw + (e.key === 'ArrowLeft' ? -5 : e.key === 'ArrowRight' ? 5 : 0),
            tilt: clamp(tilt + (e.key === 'ArrowUp' ? 5 : e.key === 'ArrowDown' ? -5 : 0), 0, 82) })
        }}
        onPointerDown={e => {
          if (!e.isPrimary) return
          drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, yaw, tilt, moved: false }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={e => {
          const d = drag.current
          if (!d || d.id !== e.pointerId) return
          const dx = e.clientX - d.x, dy = e.clientY - d.y
          if (Math.hypot(dx, dy) < 4 && !d.moved) return
          d.moved = true
          update({ yaw: d.yaw + dx * .45, tilt: clamp(d.tilt - dy * .36, 0, 82) })
        }}
        onPointerUp={e => {
          if (drag.current?.id !== e.pointerId) return
          const face = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-plane]')
          if (!drag.current.moved && face) select(Number(face.dataset.plane))
          drag.current = undefined
        }}
        onLostPointerCapture={() => { drag.current = undefined }}>
        <div className="lp-scene" aria-hidden="true" style={{
          transform: `scale(${fit * zoom / 100}) rotateX(${tilt}deg) rotateZ(${yaw}deg)`
        }}>
          {faces.map((content,i) => <div key={i} data-plane={i} data-picked={selected === i}
            hidden={solo && selected !== i} style={{
              transform: solo ? `translate(${centers[i][0]}px, ${centers[i][1]}px)`
                : `translateZ(${(depth[i]-2)*gap + offsets[i] + i*.3}px)`,
              backgroundColor: i === 2 ? light === initial.light ? 'var(--surface-card)' : `rgb(from var(--surface-card) calc(r + ${light}) calc(g + ${light}) calc(b + ${light}))` : undefined
            }}>
            {content}
            {gap > 25 && <small>0{i+1}</small>}
          </div>)}
        </div>
        <span className="lp-hint">Drag to orbit · Tap a surface to inspect</span>
      </div>
      <aside>
        <div className="lp-actions">
          <Button size="sm" onClick={() => { setSolo(false); setOffsets(layers.map(() => 0)); update({ yaw: 0, tilt: 0, gap: 0, zoom: 120 }) }}>Assemble</Button>
          <Button size="sm" onClick={() => { setSolo(false); update({ ...initial, light }) }}>Explode</Button>
        </div>
        <Slider label="Layer separation" max={120} value={gap} unit="px" onChange={gap => { setSolo(false); update({ gap }) }} />
        <Slider label="Zoom" min={60} max={175} value={zoom} unit="%" onChange={zoom => update({ zoom })} />
        <div className="lp-layers">
          {layers.map(([name], i) => <Button key={name} variant="ghost" aria-pressed={selected === i}
            onClick={() => select(i)}>0{i+1}　{name}</Button>)}
        </div>
        <div aria-live="polite">
          <strong>{layers[selected][0]} · {layers[selected][1]}</strong>
          <p>{layers[selected][2]}</p>
        </div>
        <Slider label="Layer offset" min={-80} max={80} value={offsets[selected]} unit="px"
          onChange={value => { setSolo(false); setOffsets(offsets.map((v,i) => i === selected ? value : v)) }} />
        <Slider label="Card brightness adjustment" min={-12} max={12} value={light} unit=" RGB" onChange={light => { select(2); update({ light }) }} />
        <Button aria-pressed={solo} onClick={() => setSolo(!solo)}>{solo ? 'Show all layers' : 'Isolate layer'}</Button>
      </aside>
    </dialog>
  </>
}
