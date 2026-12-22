import { useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Circle, Copy, Frame, Hand, Minus, MousePointer2, Plus, Square, Trash2, Type, Undo2 } from 'lucide-react'
import { Button, IconButton, Pressable, RichText, textRuns, Slider, type RichValue } from 'design-system-base'
import './DesignCanvas.css'

const colors = ['#232c41','#bd523b','#c99e51','#62827b','#9984a6','#f6efdc']
type Layer = { id:number; kind:'circle'|'block'|'arch'|'text'; x:number; y:number; width:number; color:string; value?:RichValue }
const initial:Layer[] = [
  {id:1,kind:'circle',x:139,y:110,width:180,color:colors[1]},
  {id:2,kind:'arch',x:31,y:167,width:198,color:colors[0]},
  {id:3,kind:'text',x:23,y:5,width:86,color:colors[0],value:{text:'Forma'}},
  {id:4,kind:'text',x:32,y:396,width:13,color:colors[0],value:{text:'Design Festival     /     Milano     /     2026'}},
]
const icons = {circle:Circle,block:Square,text:Type,arch:Frame}
export function DesignCanvas(){
  const [layers,setLayers]=useState(initial)
  const [past,save]=useState<Layer[][]>([])
  const [active,select]=useState(1)
  const [editing,edit]=useState(false)
  const [hand,pan]=useState(false)
  const [zoom,scale]=useState(1)
  const [offset,move]=useState({x:0,y:0})
  const next=useRef(5)
  const drag=useRef<{id:number;x:number;y:number;left:number;top:number;started:boolean}|null>(null)
  const index=layers.findIndex(l=>l.id===active)
  const layer=layers[index]
  function choose(id:number){ select(id);edit(false);pan(false) }
  function remember(){save(list=>[...list.slice(-39),layers])}
  function change(patch:Partial<Layer>,record=true){
    if(record) remember()
    setLayers(layers.map(l=>l===layer?{...l,...patch}:l))
  }
  function add(kind:Layer['kind'],copy=false){
    const id=next.current++
    const item:Layer=copy?{...layer,id,x:layer.x+14,y:layer.y+14}:
      {id,kind,x:75-offset.x/zoom,y:160-offset.y/zoom,width:kind==='text'?32:110,color:kind==='text'?colors[0]:colors[3],value:kind==='text'?{text:'New text'}:undefined}
    remember()
    setLayers([...layers,item])
    choose(id)
    edit(kind==='text'&&!copy)
  }
  function reorder(delta:number){
    const changed=layers.slice()
    changed.splice(index,1)
    changed.splice(index+delta,0,layer)
    remember()
    setLayers(changed)
  }
  return <section className="ws-screen studio ql-grain" aria-label="Design canvas">
    <header className="ws-line">
      <strong className="pattern-line"><Frame size={18}/>Forma poster</strong>
      <div className="pattern-line">
        <IconButton label="Select" aria-pressed={!hand} onClick={()=>pan(false)}><MousePointer2/></IconButton>
        <IconButton label="Pan" aria-pressed={hand} onClick={()=>{edit(false);pan(true)}}><Hand/></IconButton>
        <IconButton label="Add square" onClick={()=>add('block')}><Square/></IconButton>
        <IconButton label="Add circle" onClick={()=>add('circle')}><Circle/></IconButton>
        <IconButton label="Add text" onClick={()=>add('text')}><Type/></IconButton>
        <IconButton label="Undo" disabled={!past.length} onClick={()=>{
          const previous=past[past.length-1]
          setLayers(previous);save(past.slice(0,-1));choose(previous.find(l=>l.id===active)?.id??previous.at(-1)?.id??0)
        }}><Undo2/></IconButton>
      </div>
      <Button onClick={()=>{remember();setLayers(initial);choose(1);move({x:0,y:0});scale(1)}}>Reset demo</Button>
    </header>
    <aside><strong>Layers</strong>
      {layers.slice().reverse().map(l=>{
        const Icon=icons[l.kind]
        return <Button key={l.id} variant="ghost" aria-pressed={l===layer} icon={<Icon/>} onClick={()=>choose(l.id)}>
          {l.value?.text || l.kind}
        </Button>
      })}
    </aside>
    <div className="studio-field" data-hand={hand}
      onPointerDown={e=>{
        const target=(e.target as HTMLElement).closest<HTMLElement>('[data-layer]')
        const item=hand?undefined:layers.find(l=>l.id===Number(target?.dataset.layer))
        if(editing && item===layer) return
        edit(false)
        if(item)select(item.id)
        const pos=item??offset
        drag.current={id:item?.id??0,x:e.clientX,y:e.clientY,left:pos.x,top:pos.y,started:false}
        target?.setPointerCapture(e.pointerId)
        if(!target)e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e=>{
        const d=drag.current
        if(!d)return
        const dx=e.clientX-d.x,dy=e.clientY-d.y
        if(d.id){
          if(!d.started){if(Math.hypot(dx,dy)<3)return;remember();d.started=true}
          change({x:Math.round(d.left+dx/zoom),y:Math.round(d.top+dy/zoom)},false)
        }else move({x:d.left+dx,y:d.top+dy})
      }}
      onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
      <div className="studio-art ql-grain" style={{transform:`translate(${offset.x}px,${offset.y}px) scale(${zoom})`}}>
        {layers.map(l=><div key={l.id} data-layer={l.id} data-kind={l.kind} data-selected={l===layer&&!hand}
          style={{left:l.x,top:l.y,color:l.color,...(l.value?{fontSize:l.width}:{width:l.width,height:l.width})}}
          onDoubleClick={()=>{if(l.value&&!hand){choose(l.id);edit(true);remember()}}}>
          {l.kind==='arch' && <svg viewBox="0 0 200 200" width="100%" fill="none" stroke="currentColor" strokeWidth="6" aria-hidden>
            {Array.from({length:10},(_,i)=>{
              const radius=96-i*10
              return <path key={i} d={`M${100-radius} 200V100a${radius} ${radius} 0 0 1 ${radius*2} 0V200`}/>
            })}
          </svg>}
          {l.value && (editing && l===layer ? <RichText label="Canvas text" value={l.value} autoSelect onChange={value=>change({value},false)}>
            {(input,tools)=><>{input}<div className="studio-format">{tools}<Button onClick={()=>edit(false)}>Done</Button></div></>}
          </RichText> : <CanvasText value={l.value}/>)}
        </div>)}
      </div>
    </div>
    <aside><strong>Properties</strong>
      {layer && <>
        <small>Position　 X {layer.x}　 Y {layer.y}</small>
        <Slider label={layer.value?'Type size':'Size'} unit="px" min={10} max={layer.value?120:360} value={layer.width} onChange={width=>change({width})}/>
        <strong>Ink</strong>
        <div className="studio-inks">{colors.map((color,i)=><Pressable key={color} aria-label={['Navy','Clay','Ochre','Sage','Lilac','Cream'][i]} aria-pressed={color===layer.color} className="ql-grain" style={{backgroundColor:color}} onClick={()=>change({color})}/>)}</div>
        {layer.value && <Button onClick={()=>{remember();edit(true);pan(false)}}>Edit text</Button>}
        <div className="pattern-line">
          <IconButton label="Bring forward" disabled={index===layers.length-1} onClick={()=>reorder(1)}><ArrowUp/></IconButton>
          <IconButton label="Send backward" disabled={!index} onClick={()=>reorder(-1)}><ArrowDown/></IconButton>
          <IconButton label="Duplicate" onClick={()=>add(layer.kind,true)}><Copy/></IconButton>
          <IconButton label="Delete layer" onClick={()=>{remember();setLayers(layers.filter(l=>l!==layer));choose(0)}}><Trash2/></IconButton>
        </div>
      </>}
    </aside>
    <footer className="ws-line"><small>Drag the background to pan · Double-click text to edit</small>
      <div className="pattern-line">
        <IconButton label="Zoom out" disabled={zoom<=.5} onClick={()=>scale(zoom-.25)}><Minus/></IconButton>
        <Button variant="ghost" onClick={()=>{move({x:0,y:0});scale(1)}}>{zoom*100}%</Button>
        <IconButton label="Zoom in" disabled={zoom>=3} onClick={()=>scale(zoom+.25)}><Plus/></IconButton>
      </div>
    </footer>
  </section>
}

function CanvasText({value}:{value:RichValue}){
  return <>{textRuns(value.text,value.marks).map(({text,mark},i)=>
    <span key={i} style={{fontWeight:mark&1?700:400,fontStyle:mark&2?'italic':'normal'}}>{text}</span>)}</>
}
