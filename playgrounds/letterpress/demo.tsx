import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Search,RotateCcw,Copy} from 'lucide-react'
import {Input,Kbd,Button,Slider,Switch,Tabs,Dropdown} from './src/index'
const layer=(name,x,y,blur,spread,hex,opacity,inset=false)=>({name,x,y,blur,spread,hex,opacity,inset,on:true})
const soft=[
 layer('Highlight',-3,-3,5,0,'ffffff',96),
 layer('Cast shadow',2,3,6,-1,'373735',15),
 layer('Contact shadow',1,2,3,-1,'383835',7)]
const version=(id,title,layers,extras={})=>({id,title,layers,tone:250,radius:12,grain:100,size:304,...extras})
const presets=[
 version('current','Current',[
 layer('Highlight',-1,-2,4,0,'fffffd',53),layer('Contact shadow',0,2,4,-1,'363634',19),
 layer('Cast shadow',1,4,8,-2,'363634',10),layer('Ambient shadow',2,8,18,-5,'2b2b29',17)]),
 version('diagonal','Soft diagonal',[layer('Highlight',-3,-3,7,0,'ffffff',93),layer('Cast shadow',3,4,8,-1,'373735',14)],{feather:1.6}),
 version('shade','Upper-left shade',[layer('Upper-left shade',-2,-2,4,-1,'343430',7),...soft]),
 version('bevel','Soft bevel',[layer('Inner highlight',2,2,4,-1,'ffffff',93,true),layer('Inner shade',-2,-2,5,-2,'373735',9.4,true),layer('Highlight',-3,-3,7,0,'ffffff',93),layer('Cast shadow',1.5,1,7.5,-1,'373735',14.5)],{feather:0.4,radius:0,revision:1}),
 ...[0,0.6].map(feather=>version(feather?'feathered':'directional',feather?'Feathered edge':'Directional border',[
 layer('Upper-left inset',7,6,11.5,-9,'343432',feather ? 1.6 : 5.9,true),
 layer('Highlight',-2.5,-2.5,6.5,-0.5,'ffffff',82),
 layer('Cast shadow',2.5,2.5,9.5,-1.5,'373735',20),
 layer('Contact shadow',1,2,3,-1,'383835',7)
 ],{tone:feather ? 239 : 221,radius:17,revision:feather ? 2 : 1,feather,border:{name:'Directional border',on:true,width:.75,opacity:30.4,angle:154,light:'ededed',dark:'808080',strength:11,fade:0}}))]
const letter=i=>'ABCDEF'[i]
const storage='letterpress.study.v3'
function load(){
 try{
  const saved=JSON.parse(localStorage.getItem(storage))
  return presets.map((preset,i)=>saved?.[i]?.id===preset.id && saved[i].revision===preset.revision ? saved[i] : preset)
 }catch{return presets}
}
const index=()=>{
 const id=location.hash.slice(1)
 return Math.max(0,presets.findIndex(p=>p.id===(id||'feathered')))
}
const rgba=(hex,a)=>'#'+hex+Math.round(a*2.55).toString(16).padStart(2,'0')
function paint(p){
 const b=p.border
 const shadows=inset=>p.layers.filter(l=>l.on&&l.inset===inset).map(l=>(l.inset?'inset ':'')+[l.x,l.y,l.blur,l.spread].map(x=>x+'px').join(' ')+' '+rgba(l.hex,l.opacity)).join(', ')||'none'
 return {'--paper':'rgb('+p.tone+' '+p.tone+' '+(p.tone-2)+')','--grain':p.grain/100,'--size':p.size+'px','--curve':p.radius+'px','--shadows':shadows(false),'--inside':shadows(true),'--feather':p.feather?'blur('+p.feather+'px)':'none',
 '--edge':b?.on?b.opacity/100:0,'--width':(b?.width||0)+'px',
 '--line':b?'linear-gradient('+b.angle+'deg,#'+b.light+' 14%,#'+b.light+'00 '+(50-b.fade/2)+'%,#'+b.dark+'00 '+(50+b.fade/2)+'%,'+rgba(b.dark,b.strength)+' 90%)':'none'}
}
function Sample({p,plain=false}){
 return <div className="stage" style={paint(p)}><div className="paper"><div className="relief"/><div className="edge"/>
 {!plain&&<Input aria-label={p.title+' search'} defaultValue="redirect" icon={<Search/>} trailing={<Kbd>/</Kbd>}/>}
 </div></div>
}
function Demo(){
 const [items,save]=useState(load),[i,choose]=useState(index),[part,setPart]=useState('0'),[compare,show]=useState(false),[plain,hide]=useState(false),[copied,copy]=useState('')
 const p=items[i],l=part==='border'?p.border:p.layers[Number(part)]
 useEffect(()=>{try{localStorage.setItem(storage,JSON.stringify(items))}catch{}},[items])
 useEffect(()=>{const change=()=>{choose(index());setPart('0')};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
 function pick(j){choose(j);setPart('0');show(false);history.replaceState(null,'','#'+items[j].id);window.scrollTo(0,0)}
 function update(changes){save(old=>old.map((x,j)=>j===i?{...x,...changes}:x))}
 function edit(changes){update(part==='border'?{border:{...l,...changes}}:{layers:p.layers.map((x,j)=>j===Number(part)?{...x,...changes}:x)})}
 function slider(label,key,min,max,step=1,unit='px',surface=false){
 return <Slider label={label} value={(surface?p:l)[key]} min={min} max={max} step={step} unit={unit} onChange={v=>(surface?update:edit)({[key]:v})}/>
 }
 function color(label,key){return <Input aria-label={label} type="color" value={'#'+l[key]} onChange={e=>edit({[key]:e.target.value.slice(1)})}/>}
 async function exportCss(){
 const css='.paper {\n'+Object.entries(paint(p)).map(([k,v])=>'  '+k+': '+v+';').join('\n')+'\n  position:relative; box-shadow:var(--inside); background:var(--paper); border-radius:var(--curve);\n}\n.paper::before,.paper::after { content:""; position:absolute; inset:0; pointer-events:none; border-radius:inherit; }\n.paper::before { box-shadow:var(--shadows); filter:var(--feather); }\n.paper::after { padding:var(--width); background:var(--line); opacity:var(--edge); mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0); mask-composite:exclude; }'
 try{await navigator.clipboard.writeText(css);copy('Copied')}catch{copy('Copy blocked')}setTimeout(()=>copy(''),1600)
 }
 return <main>
 <header><div><small>Letterpress / Material study</small><h1>Raised paper</h1></div><Button size="sm" onClick={()=>show(!compare)}>{compare?'Edit '+letter(i):'Compare all'}</Button></header>
 {compare?<div className="gallery">{items.map((x,j)=><button key={x.id} className="choice" onClick={()=>pick(j)}><span>{letter(j)} · {x.title}</span><Sample p={x} plain/></button>)}</div>:
 <div className="workspace"><div className="preview">
 <div className="bar"><h2>{p.title}</h2><Tabs items={items.map((x,j)=>({label:letter(j),value:String(j)}))} value={String(i)} onChange={v=>pick(Number(v))}/></div>
 <Sample p={p} plain={plain}/>
 <div className="actions"><Switch checked={!plain} label="Search field" onChange={x=>hide(!x)}/><Button size="sm" icon={<RotateCcw/>} onClick={()=>update(presets[i])}>Reset {letter(i)}</Button></div>
 </div>
 <aside>
 <div className="bar"><h2>Layers</h2><Button size="sm" icon={<Copy/>} onClick={exportCss}>{copied||'Copy relief CSS'}</Button></div>
 <div className="pick"><Dropdown label="Layer" value={part} onChange={setPart} options={Object.fromEntries([...p.layers.map((x,j)=>[String(j),x.name]),...(p.border?[['border',p.border.name]]:[])])}/><Switch label="Show" checked={l.on} onChange={on=>edit({on})}/></div>
 <div className="fields">
 {slider('Opacity','opacity',0,100,.1,'%')}
 {part==='border'?<>
 {slider('Width','width',0,5,.25)}{slider('Angle','angle',0,360,1,'°')}{slider('Dark end','strength',0,100,1,'%')}{slider('Center fade','fade',0,70,1,'%')}
 <div className="colors">{color('Highlight color','light')}{color('Shade color','dark')}</div></>:<>
 <div className="colors">{color('Shadow color','hex')}<Switch label="Inset" checked={l.inset} onChange={inset=>edit({inset})}/></div>
 {slider('Horizontal','x',-20,20,.5)}{slider('Vertical','y',-20,20,.5)}{slider('Blur','blur',0,40,.5)}{slider('Spread','spread',-16,16,.5)}
 </>}
 {p.feather!==undefined&&slider('Feather','feather',0,8,.1,'px',true)}
 </div>
 <h2 className="divider">Paper</h2>
 <div className="fields">{slider('Brightness','tone',215,255,1,'',true)}{slider('Corner radius','radius',0,70,1,'px',true)}{slider('Grain opacity','grain',0,100,1,'%',true)}{slider('Grain size','size',100,600,1,'px',true)}</div>
 </aside></div>}
 </main>
}
createRoot(document.getElementById('root')!).render(<Demo/>)
