import { useState, type CSSProperties } from 'react'
import { ArrowLeft, Check, Layers, RotateCcw, Search } from 'lucide-react'
import { Avatar, Button, Card, Dropdown, Input, Slider, Tabs } from 'design-system-base'
import './DashboardLab.css'

const baseline = { name: 'No highlight', edge: 0, highlight: 0, shadow: 100, lift: 8, contact: 100, contactBlur: 4, shade: 0, ambient: 0, distance: 5, blur: 12, inset: 12 }
type Finish = typeof baseline & { compareShade?: boolean; compareSoft?: boolean; compareCrisp?: boolean; classic?: boolean; gray?: boolean; paired?: boolean; focal?: boolean }
const daylight = { ...baseline, name: 'Soft daylight', paired: true, highlight: 75, shadow: 12 }
const classic = { ...baseline, name: 'Original', classic: true, highlight: 53.3, contact: 18.8, shadow: 9.8 }
const refined = { ...classic, name: 'Crisp paper', highlight: 68, contact: 12, shadow: 8 }
const softened = { ...refined, name: 'Soft paper', compareCrisp: true, contact: 9, contactBlur: 5 }
const pearl = { ...softened, name: 'Pearl paper', compareSoft: true }
const rim = { ...pearl, name: 'Pearl rim', compareShade: true, highlight: 67.1, contact: 7.6, contactBlur: 4.1, shadow: 0, shade: 0 }
const presets = {
  rim,
  shaded: { ...rim, name: 'Shaded rim', shade: 5 },
  pearl,
  softened,
  refined,
  daylight,
  graphite: { ...daylight, name: 'Graphite focus', focal: true },
  ambient: { ...baseline, name: 'Ambient depth', ambient: 6, shadow: 76 },
  contact: { ...baseline, name: 'Softer contact', contact: 35 },
  paper: { ...baseline, name: 'Matte paper', lift: 4 },
  matte: baseline,
  original: { ...baseline, name: 'Feathered edge', edge: 30.4, highlight: 100, shadow: 100, lift: 8 },
  v2: { ...baseline, name: 'V2 · Gray border', gray: true, edge: 100, highlight: 100, shadow: 100, lift: 8 },
  clean: { ...baseline, name: 'No border', edge: 0, highlight: 100, shadow: 100, lift: 8 },
  soft: { ...baseline, name: 'Soft shadow', edge: 0, highlight: 20, shadow: 70, lift: 5 },
}
const jobs = [
  ['Field notes', 'Maya Lee', 'In print', 1850],
  ['Studio identity', 'Theo Park', 'In review', 3240],
  ['Spring catalogue', 'Iris Davis', 'In print', 2480],
  ['Gallery opening', 'Sam Ortiz', 'Delivered', 960],
  ['Edition No. 08', 'Maya Lee', 'Delivered', 1790],
] as const
const chart = [32,48,39,67,55,76,43,62,86,68,92,81]
const money = (n: number) => '$' + n.toLocaleString('en-US')

function finishStyle(f: Finish) {
  const tint = (value: string, amount: number) => `color-mix(in srgb, ${value} ${amount}%, transparent)`
  if (f.classic) {
    const low = (x: number) => `-1px -2px 4px ${tint('light-dark(#fffffd, #ffffff13)', f.highlight)},
      ${x}px 2px ${f.contactBlur}px -1px ${tint('light-dark(#363634, #000)', f.contact)},
      ${1+x}px 4px 8px -2px ${tint('light-dark(#363634, #000)', f.shadow)}`
    return {
      '--surface-base': 'light-dark(#ececea, #20201e)',
      '--surface-body': 'light-dark(#fafaf8, #252523)',
      '--surface-card': f.compareSoft ? 'light-dark(#f1f1ef, #252523)' : 'var(--surface-base)',
      '--surface-floating': 'var(--surface-body)',
      '--surface-recessed': 'var(--surface-body)',
      '--surface-depressed': 'light-dark(#dededc, #454543)',
      '--border-default': 'light-dark(#dededc, #41413f)',
      '--shadow-low': low(0),
      '--shadow-medium': 'var(--shadow-low), var(--ql-lift)',
      '--ql-cast': f.compareSoft
        ? `${low(1)}, 3px 8px 18px -5px light-dark(#2b2b292b, #0009),
          -3px -3px 6px -1px ${tint('light-dark(#363634, #000)', f.shade)}`
        : 'var(--shadow-medium)',
      '--ql-inside': 'inset 0 0 transparent',
      '--dash-edge': 0,
    } as CSSProperties
  }
  // Opposing lobes share one light direction. A recess reverses which side is lit.
  const light = tint('light-dark(#fff, #ffffff20)', f.highlight)
  const shade = (opacity: number) => tint('light-dark(#373735, #000)', opacity)
  const { distance: d, blur } = f
  const cast = f.paired
    ? `-${d}px -${d}px ${blur}px ${light}, ${d}px ${d}px ${blur}px ${shade(f.shadow)}`
    : `-2.5px -2.5px 6.5px -0.5px ${tint('light-dark(#ffffffd1, #ffffff0a)', f.highlight)},
    2.5px 2.5px 9.5px -1.5px ${tint('light-dark(#37373533, #0009)', f.shadow)},
    1px 2px 3px -1px ${tint('light-dark(#38383512, #0005)', f.shadow * f.contact / 100)},
    0 0 8px -1px ${tint('light-dark(#373735, #000)', f.ambient)}`
  return {
    '--surface-base': 'light-dark(#e0e0de, #191917)',
    '--surface-body': 'light-dark(#f4f4f2, #292927)',
    '--surface-floating': 'light-dark(#fffffd, #393937)',
    '--surface-recessed': 'light-dark(#eaeae8, #20201e)',
    '--surface-depressed': 'light-dark(#c5c5c3, #080806)',
    '--ql-inside': 'inset 7px 6px 11.5px -9px light-dark(#34343204, #0001)',
    '--dash-edge': f.edge / 100,
    '--ql-cast': cast,
    ...(f.paired && {
      '--ql-inside': 'inset 0 0 transparent',
      '--ql-inset': `inset ${d/2}px ${d/2}px ${blur/2}px ${shade(f.inset)}, inset -${d/2}px -${d/2}px ${blur/2}px ${light}`,
    }),
    '--shadow-low': 'var(--ql-inside), var(--ql-cast)',
    '--shadow-medium': 'var(--shadow-low), var(--ql-lift)',
    '--surface-card': `rgb(from var(--surface-body) calc(r + ${f.lift}) calc(g + ${f.lift}) calc(b + ${f.lift}))`,
  } as CSSProperties
}

export function DashboardLab() {
  const [finish, setFinish] = useState<Finish>(presets.rim)
  const [mode, setMode] = useState('b')
  const [filter, setFilter] = useState('All orders')
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState<'week' | 'month'>('month')
  const rows = jobs.filter(([title, owner, status]) => (filter === 'All orders' || status === filter)
    && (title + ' ' + owner).toLowerCase().includes(query.trim().toLowerCase()))
  const values = period === 'week' ? chart.slice(-7) : chart
  const total = values.reduce((sum, n) => sum + n * 24, 0)
  const reference = finish.compareShade ? rim : finish.compareSoft ? softened : finish.compareCrisp ? refined : finish.classic ? classic : finish.focal ? { ...finish, name: 'Soft daylight', focal: false } : baseline
  const panes = mode === 'both' ? ['a','b'] : [mode]
  return <main className="dash-lab">
    <header>
      <a href="#/letterpress/elevation"><ArrowLeft size={16}/> Surface elevation</a>
      <h1>Dashboard playground</h1>
      <Tabs items={[{value:'a',label:'A · '+reference.name},{value:'both',label:'Compare'},{value:'b',label:'B · Preview'}]} value={mode} onChange={setMode} />
    </header>
    <section className="dash-tools" aria-label="Preview settings">
      <div>
        <div className="dash-presets">
          {Object.entries(presets).map(([key,p]) => <Button key={key} size="sm" variant={p.name===finish.name?'primary':'ghost'}
            aria-pressed={p.name===finish.name} onClick={() => { setFinish(p); if(mode==='a') setMode('b') }}>{p.name}</Button>)}
          <Button variant="ghost" size="sm" icon={<RotateCcw/>} onClick={() => { setFinish(presets.rim); setMode('b') }}>Reset</Button>
        </div>
        <p>{finish.compareShade ? 'Pearl rim keeps the upper-left light without extra shade. Compare your edits against A.' : finish.compareSoft ? 'Lighter gray cards with the shadow shifted 1px to the right.' : finish.classic ? 'Adjust the tight contact shadow without changing the recessed controls.' : finish.focal ? 'Same light and height. Only the revenue card changes tone.' : finish.paired ? 'Light from the upper left. Fields and selected rows reverse the light and shadow.' : 'Adjust B. Search, filters and dates stay in sync across both dashboards.'}</p>
      </div>
      <div className="dash-sliders">
      {(finish.classic ? [
        ['highlight','Upper-left light',100],
        ...(finish.compareShade ? [['shade','Upper-left shade',15] as const] : []),
        ['contact','Contact shadow',35], ['contactBlur','Contact blur',8], ['shadow','Lower shadow',25],
      ] as const : finish.paired ? [
        ['highlight','Light opacity',100], ['shadow','Shadow opacity',40], ['inset','Inset opacity',40],
        ['distance','Offset',12], ['blur','Blur',30], ['lift','Card brightness',11],
      ] as const : [['ambient','Ambient depth',15],['contact','Contact shadow',100],['shadow','Cast shadow',100],['edge',finish.gray ? 'Border opacity' : 'Edge opacity',100],['highlight','Upper-left light',100],['lift','Card brightness',11]] as const).map(([key,label,max]) =>
        <Slider key={key} label={label} max={max} step={finish.classic || key==='edge' ? .1 : 1} unit={key==='lift'?' RGB':key==='distance'||key==='blur'||key==='contactBlur'?'px':'%'} value={finish[key]}
          onChange={n=>{setFinish({...finish,name:'Custom', [key]:n}); if(mode==='a') setMode('b')}} />)}
      </div>
    </section>
    <div className="dash-panes">
      {panes.map(id => <section className="dash-pane" key={id} aria-label={id==='a'?reference.name+' dashboard':'Preview dashboard'}>
        <h2>{id==='a'?'A　'+reference.name: 'B　'+finish.name}</h2>
        <div className="dash-sheet" data-classic={finish.classic || undefined} data-gray={id === 'b' && finish.gray || undefined} style={finishStyle(id === 'b' ? finish : reference)}>
          <nav aria-label="Filter orders">
            <strong><Layers size={17}/> Folio</strong>
            {['All orders','In review','In print','Delivered'].map(item=><Button key={item} size="sm" variant="ghost"
              aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</Button>)}
          </nav>
          <div className="dash-body">
            <div className="dash-line">
              <h3>Studio overview</h3>
              <Dropdown label="Period" value={period} options={{week:'Last 7 days',month:'Last 30 days'}} onChange={setPeriod}/>
            </div>
            <div className="dash-metrics">
              <Card data-focal={id==='b' && finish.focal || undefined}><span>Revenue</span><strong>{money(total)}</strong>
                <div className="dash-chart" aria-label="Revenue trend">{values.map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div>
              </Card>
              <Card><span>Orders</span><strong>{values.length*3}</strong>
                <div className="dash-chart">{values.map((v,i)=><i key={i} style={{height:((v+i*8)%68+30)+'%'}}/>)}</div>
              </Card>
            </div>
            <Card className="dash-orders">
              <div className="dash-line"><strong>Recent orders</strong><Input type="search" icon={<Search/>} aria-label="Find order" placeholder="Find order" value={query} onChange={e=>setQuery(e.target.value)} /></div>
              {rows.map(([title,owner,status,amount])=><div key={title} className="dash-row">
                <Avatar name={owner} size={24}/><span>{title}<small>{owner}</small></span>
                <small>{status==='Delivered' && <Check size={12}/>} {status}</small><span>{money(amount)}</span>
              </div>)}
              {!rows.length && <p>No matching orders.</p>}
              {(query || filter!=='All orders') && <Button size="sm" onClick={()=>{setQuery('');setFilter('All orders')}}>Clear filters</Button>}
            </Card>
          </div>
        </div>
      </section>)}
    </div>
  </main>
}
