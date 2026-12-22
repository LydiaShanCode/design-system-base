import { useState } from 'react'
import { Boxes, Landmark, Search, ArrowUpRight, Check } from 'lucide-react'
import { Avatar, Badge, Button, Card, Input, Tabs } from 'design-system-base'
import './Operations.css'

const products = [
  {name:'Linen notebook', id:'LN-104', stock:8, target:60, bin:'A · 04'},
  {name:'Brass clip set', id:'BC-210', stock:42, target:50, bin:'A · 12'},
  {name:'Grid desk pad', id:'GD-118', stock:0, target:36, bin:'B · 08'},
  {name:'Walnut pen tray', id:'WP-061', stock:16, target:24, bin:'C · 03'},
  {name:'Fountain pen', id:'FP-342', stock:12, target:80, bin:'B · 14'},
  {name:'Cotton paper', id:'CP-550', stock:88, target:120, bin:'D · 02'},
]
const bills = [
  {name:'North Paper Co.', id:'INV-0912', amount:3240, memo:'Paper delivery', date:'Dec 21', bank:'4082'},
  {name:'Cedar Studio', id:'INV-0908', amount:1850, memo:'Brand photography', date:'Dec 22', bank:'7150'},
  {name:'Atlas Freight', id:'INV-0903', amount:490, memo:'Freight charges', date:'Dec 22', bank:'6631'},
  {name:'Field Press', id:'INV-0894', amount:2460, memo:'Winter catalogue', date:'Dec 24', bank:'5130'},
]
const usd = (n:number) => n.toLocaleString('en-US',{style:'currency',currency:'USD'})
const low = (p:typeof products[number]) => p.stock < p.target/4

export function Operations({payments, device}:{payments:boolean; device:string}) {
  const [index, select] = useState(0)
  const [detail, show] = useState(false)
  const [filter, setFilter] = useState('All')
  const [query, search] = useState('')
  const [units, setUnits] = useState(products.map(p=>p.stock))
  const [quantity, edit] = useState('')
  const [paid, approve] = useState<string[]>([])
  const stock = products.map((p,i)=>({...p,stock:units[i]}))
  const product = stock[index]
  const bill = bills[index]
  const due = bills.filter(b=>!paid.includes(b.id))
  const balance = 48260 - bills.filter(b=>paid.includes(b.id)).reduce((sum,b)=>sum+b.amount,0)
  const options = payments ? ['All','Pending','Scheduled'] : ['All','Low stock','In stock']
  const titles = payments ? ['Payments','Review'] : ['Stock','Receive']
  const matches = (item:{name:string;id:string}) => (item.name+' '+item.id).toLowerCase().includes(query.trim().toLowerCase())
  function open(i:number) {
    select(i)
    edit('')
    show(true)
  }
  const rows = payments ? bills.map((b,i)=>{
    const scheduled = paid.includes(b.id)
    const state = scheduled?'Scheduled':'Pending'
    if(!matches(b) || (filter!=='All' && state!==filter)) return null
    return <Button variant="ghost" className="ops-row" aria-pressed={index===i} key={b.id} onClick={()=>open(i)}>
      <Avatar name={b.name} size={32}/>
      <span>{b.name}<small>{b.id} · {b.date}</small></span>
      <Badge tone={scheduled?'accent':'neutral'}>{state}</Badge>
      <strong>{usd(b.amount)}</strong>
    </Button>
  }) : stock.map((p,i)=>{
    if(!matches(p) || (filter==='Low stock' && !low(p)) || (filter==='In stock' && !p.stock)) return null
    return <Button variant="ghost" className="ops-row" aria-pressed={index===i} key={p.id} onClick={()=>open(i)}>
      <span>{p.name}<small>{p.id} · {p.bin}</small></span>
      <span className="ops-level ql-grain" data-low={low(p)}><i className="ql-grain" style={{width:Math.min(100,p.stock/p.target*100)+'%'}}/></span>
      <strong>{p.stock}</strong>
      <Badge tone={low(p)?'danger':'neutral'}>{!p.stock?'Empty':low(p)?'Low':'In stock'}</Badge>
    </Button>
  })
  const list = <>
    <h1 className="ql-editorial">{payments?'Payments':'Inventory'}</h1>
    {payments ? <Card className="ops-balance" padding="lg">
      <small>Available after scheduled payments</small>
      <strong>{usd(balance)}</strong>
      <small>{due.length} pending · {usd(due.reduce((sum,b)=>sum+b.amount,0))}</small>
    </Card> : <div className="ops-stats">
      <span>Products<strong>{stock.length}</strong></span>
      <span>On hand<strong>{units.reduce((a,b)=>a+b,0)}</strong></span>
      <span>Low or empty<strong>{stock.filter(low).length}</strong></span>
    </div>}
    <div className="ops-filter">
      <Tabs items={options.map(value=>({value,label:value}))} value={filter} onChange={setFilter}/>
      <Input aria-label="Search records" placeholder={payments?'Find invoice':'Find product or SKU'} icon={<Search/>} value={query} onChange={e=>search(e.target.value)}/>
    </div>
    <div className="ops-list">{rows.some(Boolean) ? rows : <p>No matches. Try another search or filter.</p>}</div>
  </>
  const review = payments ? <>
    <h1 className="ql-editorial">Payment details</h1>
    <Card padding="lg" className="ops-detail">
      <div className="pattern-line"><Avatar name={bill.name} size={32}/><strong>{bill.name}</strong></div>
      <strong className="ops-amount">{usd(bill.amount)}</strong>
      <div className="ws-line"><small>Invoice</small>{bill.id}</div>
      <div className="ws-line"><small>For</small>{bill.memo}</div>
      <div className="ws-line"><small>To</small>ACH · •••• {bill.bank}</div>
      <div className="ws-line"><small>Send on</small>{bill.date}, 2026</div>
      {paid.includes(bill.id) ? <div className="ws-line"><span role="status" className="pattern-line"><Check size={16}/>Scheduled</span>
        <Button onClick={()=>approve(paid.filter(id=>id!==bill.id))}>Undo</Button></div> :
        <Button variant="primary" size="lg" icon={<ArrowUpRight/>} onClick={()=>approve([...paid,bill.id])}>Schedule payment</Button>}
      <small>Demo only. No money moves.</small>
    </Card>
  </> : <>
    <h1 className="ql-editorial">Receive stock</h1>
    <Card padding="lg" className="ops-detail">
      <strong>{product.name}</strong>
      <small>{product.id} · Bin {product.bin}</small>
      <div className="ws-line"><small>On hand</small><strong role="status">{product.stock} units</strong></div>
      <div className="ws-line"><small>Target</small>{product.target} units</div>
      <form onSubmit={e=>{
        e.preventDefault()
        setUnits(units.map((n,i)=>i===index?n+Number(quantity):n))
        edit('')
      }}>
        <label>Units received<Input type="number" min={1} max={9999} required value={quantity} placeholder="0" onChange={e=>edit(e.target.value)}/></label>
        <Button type="submit" size="lg" variant="primary" disabled={!Number(quantity)}>Update stock</Button>
      </form>
      <Button variant="ghost" disabled={product.stock===products[index].stock} onClick={()=>setUnits(units.map((n,i)=>i===index?products[i].stock:n))}>Reset count</Button>
    </Card>
  </>
  function screen(second:boolean){
    const desktop=device==='Desktop'
    return <section className="ws-screen ops ql-grain" aria-label={payments?'Payments hub':'Inventory management'}>
      <header className="ws-line">
        <strong className="pattern-line">{payments?<Landmark size={19}/>:<Boxes size={19}/>}{payments?'Ledger':'Stockroom'}</strong>
        <span className="pattern-line"><small>{payments?'Sandbox · USD':'Portland warehouse'}</small><Avatar name="Maya Lee" size={32}/></span>
      </header>
      {device==='Mobile' && <Tabs items={titles.map(value=>({value,label:value}))} value={titles[Number(detail)]} onChange={v=>show(v===titles[1])}/>}
      <div className="ws-columns">
        {(desktop || !second) && <article>{list}</article>}
        {(desktop || second) && <article>{review}</article>}
      </div>
    </section>
  }
  return <>{screen(device==='Mobile' && detail)}{device==='iPhone Duo' && screen(true)}</>
}
