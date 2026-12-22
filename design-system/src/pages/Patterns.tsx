import { useState } from 'react'
import { ArrowUpRight, FileCode2 } from 'lucide-react'
import { Button, Checkbox, Dropdown } from 'design-system-base'
import './Patterns.css'

export const habits = [
  { name: 'Walk 20 minutes', color: 'var(--ql-chart-teal, #519986)', week: '1101111' },
  { name: 'Read 10 pages', color: 'var(--ql-chart-orange, #ca8849)', week: '1011010' },
  { name: 'Lights out by 10', color: 'var(--ql-chart-purple, #8882ce)', week: '0110100' },
]
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function Habits({ compact = false }) {
  const [week, setWeek] = useState(() => habits.map(h => [...h.week].map(v => v === '1')))
  const [day, setDay] = useState(6)
  const done = week.filter(row => row[day]).length
  return (
    <div className="pattern habits">
      <div className="habit-heading">
        {compact ? <a href="#/patterns/habit-tracker">Today’s habits <ArrowUpRight size={14} /></a> :
          <Dropdown label="Check-in day" options={{0:'Monday',1:'Tuesday',2:'Wednesday',3:'Thursday',4:'Friday',5:'Saturday',6:'Sunday · Today'}}
            value={String(day)} onChange={v => setDay(Number(v))} />}
        <span role="status">{done} of {habits.length} done</span>
      </div>
      <div className="habit-week habit-days" aria-hidden>
        {days.map((label, d) => <span key={label} data-current={day === d}>{label[0]}</span>)}
      </div>
      {habits.map(({ name, color }, i) => (
        <div className="habit-row" key={name}>
          <Checkbox label={name} checked={week[i][day]} onChange={checked =>
            setWeek(rows => rows.map((row, index) => index === i ? row.map((v,d) => d === day ? checked : v) : row))} />
          <span className="habit-week" style={{color}} role="img"
            aria-label={'Completed days: ' + (days.filter((_,d) => week[i][d]).join(', ') || 'none')}>
            {week[i].map((v,d) => <i key={d} data-done={v} />)}
          </span>
        </div>
      ))}
    </div>
  )
}

export function Agent() {
  const [accepted, accept] = useState(false)
  return <div className="pattern">
    <a href="#/patterns/agent-ide">Agentic IDE <ArrowUpRight size={14}/></a>
    <div className="pattern-message">Ignore spaces in search.</div>
    <div className="pattern-row">
      <span className="pattern-line"><FileCode2 size={16}/> search.ts <small>{accepted?'Applied':'+1 −1'}</small></span>
      <Button size="sm" onClick={()=>accept(!accepted)}>{accepted?'Undo':'Apply change'}</Button>
    </div>
  </div>
}
