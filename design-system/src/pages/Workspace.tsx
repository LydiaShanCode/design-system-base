import { AgentIDE } from './AgentIDE'
import { DesignCanvas } from './DesignCanvas'
import { Operations } from './Operations'
import { useState } from 'react'
import { ArrowLeft, Plus, Sprout } from 'lucide-react'
import { Avatar, Button, Card, Checkbox, Dropdown, IconButton, Input, Tabs, brands, useBrand } from 'design-system-base'
import { days, habits } from './Patterns'
import './Workspace.css'

const devices = ['Desktop', 'Mobile', 'iPhone Duo']
const apps = { 'habit-tracker': 'Habit tracker', 'agent-ide': 'Agentic IDE', inventory: 'Inventory', payments: 'Payments hub', 'canvas': 'Design canvas' }
export function Workspace({ pattern }: { pattern: string }) {
  const operations = pattern === 'inventory' || pattern === 'payments'
  const { brand, setBrand } = useBrand()
  const [previews, setPreviews] = useState<Record<string,string>>({})
  const editor = pattern === 'canvas'
  const device = editor ? 'Desktop' : previews[pattern] ?? (pattern === 'habit-tracker' || window.innerWidth < 960 ? 'Mobile' : 'Desktop')
  const [detail, setDetail] = useState(false)
  const [rows, setRows] = useState(() => habits.map(h => ({...h, checks: [...h.week].map(x => x === '1')})))
  const [day, setDay] = useState(6)
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const counts = days.map((_,i) => rows.filter(r => r.checks[i]).length)
  const total = counts.reduce((a,b) => a+b,0)
  const desktop = device === 'Desktop'
  const duo = device === 'iPhone Duo'
  const titles = ['Daily habits', 'Weekly report']

  const checkIn = <>
    <small>December 14–20 · 2026</small>
    <h1 className="ql-editorial">{day === 6 ? 'Today' : days[day] + ', Dec ' + (14+day)}</h1>
    <div className="ws-days">
      {days.map((d,i) => <Button key={d} variant={day===i?'primary':'ghost'} aria-pressed={day===i} onClick={()=>setDay(i)}>
        {d}<strong>{14+i}</strong>
      </Button>)}
    </div>
    <Card padding="lg">
      <div className="ws-line"><strong>Routine</strong><small role="status">{counts[day]} of {rows.length} complete</small></div>
      {rows.map((r,i) => <div className="ws-line ws-item" key={i}>
        <Checkbox checked={r.checks[day]} label={r.name} onChange={value=>setRows(rows.map((row,j)=>i===j ?
          {...row, checks:row.checks.map((old,d)=>day===d?value:old)} : row))} />
        <span className="habit-week" style={{color:r.color}} aria-label={r.checks.filter(Boolean).length+' days completed'} role="img">
          {r.checks.map((checked,d)=><i key={d} data-done={checked}/>)}
        </span>
      </div>)}
      {adding ? <form onSubmit={e=>{
        e.preventDefault()
        if(!name.trim()) return
        setRows([...rows,{name:name.trim(),week:'0000000',checks:Array(7).fill(false),color:'var(--ql-chart-blue, #5387b8)'}])
        setName('')
        setAdding(false)
      }}>
        <Input autoFocus aria-label="Habit name" placeholder="Habit name" value={name} maxLength={38} onChange={e=>setName(e.target.value)}/>
        <Button type="submit" disabled={!name.trim()} variant="primary">Add</Button>
        <Button variant="ghost" onClick={()=>setAdding(false)}>Cancel</Button>
      </form> : <Button icon={<Plus/>} onClick={()=>setAdding(true)}>New habit</Button>}
    </Card>
  </>
  const report = <>
    <small>December 14–20 · 2026</small>
    <h1 className="ql-editorial">This week</h1>
    <Card padding="lg">
      <div className="ws-line"><strong>Daily progress</strong><small>{total} of {rows.length*7} check-ins</small></div>
      <div className="ws-chart">
        {counts.map((n,i)=><div key={i}>{n}<div className="ws-track ql-grain"><div className="ql-grain" style={{height:n/rows.length*100+'%'}}/></div>{days[i]}</div>)}
      </div>
    </Card>
    <h3>By habit</h3>
    {rows.map((r,i)=><div className="ws-line ws-item" key={i}>
      <span>{r.name}</span><strong>{r.checks.filter(Boolean).length}/7</strong>
    </div>)}
  </>
  function screen(second: boolean) {
    return <section className="ws-screen ql-grain" aria-label={titles[Number(second)]}>
      <header className="ws-line">
        <strong className="pattern-line"><Sprout size={18}/>Daily</strong>
        <Avatar name="Maya Lee" size={32}/>
      </header>
      {device==='Mobile' && <Tabs items={titles.map(value=>({value,label:value}))} value={titles[Number(detail)]} onChange={v=>setDetail(v===titles[1])}/>}
      <div className="ws-columns">
        {(desktop || !second) && <article>{checkIn}</article>}
        {(desktop || second) && <article>{report}</article>}
      </div>
    </section>
  }
  return <main className="ws ql-grain">
    <header className="ws-tools ql-grain">
      <a href="#/" className="ds-brandlink"><ArrowLeft size={15}/>Design system</a>
      <strong>Patterns</strong>
      <Dropdown label="Pattern" options={apps} value={pattern} onChange={v=>{
        setDetail(false)
        window.location.hash='#/patterns/'+v
      }}/>
      {editor ? <small>Desktop preview</small> : <Tabs items={devices.map(value=>({value,label:value}))} value={device} onChange={v=>setPreviews({...previews,[pattern]:v})}/>}
      <Dropdown label="Brand" value={brand} options={brands} onChange={setBrand}/>
    </header>
    <div className="ws-stage" data-device={device}>
      {pattern==='agent-ide' ? <AgentIDE device={device}/> : editor ? <DesignCanvas/> : operations ? <Operations key={pattern} payments={pattern==='payments'} device={device}/> :
        <>{screen(device==='Mobile' && detail)}{duo && screen(true)}</>}
    </div>
  </main>
}
