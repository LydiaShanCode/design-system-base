import { useState } from 'react'
import { ArrowUp, Check, ChevronRight, Code2, FileCode2, Folder, GitBranch, PanelRight, Terminal } from 'lucide-react'
import { Button, Dropdown, IconButton, Input, Pressable, Tabs } from 'design-system-base'
import './AgentIDE.css'

const tasks = [
  {title:'Normalize search', file:'search.ts', request:'Ignore spaces around a search and match either case.', reason:'Search compares the raw input with lowercase titles. I’ll normalize the query before filtering.', before:'query', after:'query.trim().toLowerCase()', input:'  Maps ', expected:'maps'},
  {title:'Clean up filenames', file:'export.ts', request:'Replace spaces in export filenames with hyphens.', reason:'The export passes the title straight through. I’ll collapse runs of spaces into a single hyphen.', before:'title', after:"title.replace(/ +/g, '-')", input:'Field  Notes', expected:'Field-Notes'},
  {title:'Handle blank names', file:'profile.ts', request:'Show Guest when a profile name is empty.', reason:'A blank name leaves the profile header empty. I’ll trim whitespace and add a fallback.', before:'name', after:"name.trim() || 'Guest'", input:'   ', expected:'Guest'},
]
type State = {applied:boolean; tested:boolean; history:string[]}

export function AgentIDE({device}:{device:string}) {
  const [id,pick] = useState(0)
  const [states,set] = useState<State[]>(()=>tasks.map(()=>({applied:false,tested:false,history:[]})))
  const [draft,write] = useState('')
  const [tab,switchTab] = useState('Diff')
  const [review,show] = useState(false)
  const [terminal,toggle] = useState(false)
  const [panel,expand] = useState(true)
  const task=tasks[id]
  const state=states[id]
  const desktop=device==='Desktop'
  function update(patch:Partial<State>){
    set(states.map((s,i)=>i===id?{...s,...patch}:s))
  }
  function choose(i:number){
    pick(i);write('');switchTab('Diff');toggle(false)
  }
  function inspect(){
    expand(true);show(true);switchTab('Diff')
  }
  function test(){
    update({tested:true});toggle(true);expand(true);show(true)
  }
  function send(){
    const message=draft.trim()
    if(!message)return
    const run=/test|check/i.test(message)
    const diff=/diff|review/i.test(message)
    if(diff||run)inspect()
    if(run)toggle(true)
    const answer=run?'The sample check passed against the proposed change.':diff?'I opened the diff for '+task.file+'.':/why|explain/i.test(message)?task.reason:'This demo supports “Explain”, “Review diff” and “Run tests”.'
    update({tested:state.tested||run,history:[...state.history,message,answer]})
    write('')
    requestAnimationFrame(()=>document.querySelector('.ide-log')?.scrollTo(0,1e6))
  }
  const thread=<article className="ide-thread">
    <div className="ws-line"><strong>{task.title}</strong>
      <IconButton label="Toggle review" variant="ghost" onClick={()=>desktop?expand(!panel):inspect()}><PanelRight/></IconButton>
    </div>
    <div className="ide-log" role="log">
      <div className="pattern-message">{task.request}</div>
      <details><summary>Explored 2 files</summary><small>Read {task.file} and its test file</small></details>
      <p>{task.reason}</p>
      <Pressable className="ide-result ql-grain" onClick={inspect}>
        <FileCode2 size={15}/>{task.file} <span className="ide-plus">+1</span><span className="ide-minus">−1</span><ChevronRight size={14}/>
      </Pressable>
      {state.tested && <small className="pattern-line"><Check size={14}/>1 sample check passed</small>}
      <p>{state.applied?'Applied to the demo workspace.':'One change ready for review.'}</p>
      {state.history.map((text,i)=><div key={i} className={i%2?'':'pattern-message'}>{text}</div>)}
    </div>
    <form className="ql-grain" onSubmit={e=>{e.preventDefault();send()}}>
      <Input aria-label="Message coding agent" placeholder="Ask a follow-up…" value={draft} onChange={e=>write(e.target.value)}/>
      <div className="ws-line"><Button size="sm" variant="ghost" icon={<Terminal/>} onClick={test}>Run tests</Button>
        <IconButton label="Send" disabled={!draft.trim()} type="submit"><ArrowUp/></IconButton></div>
    </form>
  </article>
  const code=<article className="ide-review">
    <div className="ws-line"><Tabs items={['Diff','File'].map(value=>({label:value,value}))} value={tab} onChange={switchTab}/>
      <IconButton label="Toggle terminal" variant="ghost" onClick={()=>toggle(!terminal)}><Terminal/></IconButton></div>
    <div className="pattern-line"><FileCode2 size={15}/>src/{task.file}</div>
    <pre className="ql-grain"><code>{'export function normalize(\n  '+task.before+': string\n) {\n'}
      {tab==='Diff' ? <><span className="ide-minus">−  return {task.before}</span><span className="ide-plus">+  return {task.after}</span></> : '  return '+(state.applied?task.after:task.before)+'\n'}
      {'}'}</code></pre>
    <div className="ws-line"><small>{state.applied?'Applied':'1 file changed'}</small>
      <Button variant={state.applied?'secondary':'primary'} onClick={()=>update({applied:!state.applied})}>{state.applied?'Undo':'Apply change'}</Button></div>
    {terminal && <div className="ide-terminal"><strong>Terminal · simulation</strong>
      <pre>{state.tested?`$ npm test -- ${task.file.replace('.ts','.test.ts')}\n✓ "${task.input}" → "${task.expected}"\n1 passed`:'Ready to check the proposed change.'}</pre>
      <Button size="sm" onClick={test}>Run tests</Button></div>}
  </article>
  function screen(right:boolean){
    return <section className="ws-screen ide ql-grain" aria-label={right?'Code review':'Coding workspace'}>
      <header className="ws-line"><strong className="pattern-line"><Code2 size={18}/>Atlas</strong>
        <small className="pattern-line"><GitBranch size={14}/>main · Demo</small></header>
      {!desktop && <Dropdown label="Thread" value={task.title} options={Object.fromEntries(tasks.map(t=>[t.title,t.title]))} onChange={v=>choose(tasks.findIndex(t=>t.title===v))}/>}
      {device==='Mobile' && <Tabs items={['Thread','Review'].map(value=>({label:value,value}))} value={review?'Review':'Thread'} onChange={v=>show(v==='Review')}/>}
      <div className="ide-layout" data-panel={panel}>
        {desktop && <aside className="ql-grain"><small>Threads</small>
          {tasks.map((t,i)=><Button variant="ghost" key={t.title} aria-pressed={i===id} onClick={()=>choose(i)}>{t.title}</Button>)}
          <small className="pattern-line"><Folder size={14}/>src</small>
          {tasks.map((t,i)=><Button key={t.file} variant="ghost" icon={<FileCode2/>} onClick={()=>{choose(i);inspect();switchTab('File')}}>{t.file}{states[i].applied?' •':''}</Button>)}
        </aside>}
        {(desktop||!right)&&thread}
        {(desktop?panel:right)&&code}
      </div>
    </section>
  }
  return <>{screen(device==='Mobile'&&review)}{device==='iPhone Duo'&&screen(true)}</>
}
