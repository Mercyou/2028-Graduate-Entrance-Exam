'use client'
import {useEffect,useRef,useState} from 'react'
import {BookOpen,ArrowRight,ChevronRight,Check,Cloud,Flame,Home,Map,NotebookPen,RotateCcw,ChartNoAxesColumn,Lock,X,Trash2,PenLine,Target,Zap,Clock3,Triangle,FunctionSquare,Infinity as Inf,Sigma,Divide,Grid2X2,CloudOff,Undo2} from 'lucide-react'
const en=(text:string)=><span lang="en" className="translation">{text}</span>
type A={id:string,t:number,q:string,answer:string,ok:boolean,mode:string,day:string}
const date=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
import {units,questions,correct,ids,pool,num} from './bank'
import Lab from './lab'
import {Waves,Activity,Shuffle,Download,Thermometer,Workflow,Timer,Play,SlidersHorizontal,BookMarked,Calculator,Compass,ChartSpline} from 'lucide-react'
import {sets,mocks,paperIds,papers,context,topic,more} from './papers'
import {lessons} from './reader'
Object.assign(questions,more)
const fullPool = [...pool,...Object.keys(more)]
function sectionFor(q:string){const n=Number(q.split('-')[0]);return topic[q]??(n===18?7:n===19?9:n)}
function Theory({i}:{i:number}){
 const [title,why,formula,example,...steps]=lessons[i]
 return <article className="reader">
 <small>第 {i+1} 讲 · {units[i][1]}</small><h2>{title}</h2>
 <p>{why}</p><div className="formula842">{formula}</div>
 <h3>例题</h3><p>{example}</p>
 <ol>{steps.slice(0,3).map(s=><li key={s}>{s}</li>)}</ol>
 <p className="trap"><b>易错点　</b>{steps[3]}</p>
 <details><summary>英文要点</summary><p lang="en">{units[i][3]}</p></details>
 </article>
}
function Stem({id}:{id:string}){
 const src=context(id),n=Number(id.split('-')[0])
 const common=src?.text||([18,19].includes(n)?units[n][2]:'')
 if(!common)return null
 return <div className="stem">{common}
 {n===21&&<svg className="servo" viewBox="0 0 520 160" role="img" aria-label="六个串联方块，第二、五、六个方块的输出分别负反馈至第一、二、五个方块前">
 <defs><marker id="arr842" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L5 3L0 6Z" fill="#546baf"/></marker></defs>
 <g stroke="#546baf" strokeWidth="2" fill="none"><path d="M10 80H510" markerEnd="url(#arr842)"/>{['M196 80V138H38V95','M427 80V20H125V65','M497 80V138H351V95'].map(s=><path key={s} d={s} markerEnd="url(#arr842)"/>)}</g>
 {[38,125,351].map((x,i)=><g key={x}><circle cx={x} cy="80" r="14" fill="white" stroke="#546baf" strokeWidth="2"/><text x={x} textAnchor="middle" y="86" fontSize="18">Σ</text><text x={x-21} y={i===1?57:116} fontSize="21">−</text></g>)}
 {[62,149,209,269,374,444].map((x,i)=><g key={x}><rect x={x} y="61" width="40" height="38" rx="3" fill="#fff" stroke="#546baf" strokeWidth="2"/><text fontSize="21" x={x+20} textAnchor="middle" y="87">{['G₁','G₂','G₃','G₄','G₅','G₆'][i]}</text></g>)}
 <g fill="#203a83" fontSize="20"><text x="4" y="68">r</text><text x="183" y="55">x</text><text x="420" y="107">v</text><text x="492" y="65">y</text>{[196,427,497].map(x=><circle cx={x} cy="80" r="4" key={x}/>)}</g></svg>}
 {n===20&&<svg className="servo" viewBox="0 0 500 112" role="img" aria-label="指令经过比较器、放大器、伺服电机、工作台，由角度测量元件取样，反馈接法待定">
 <defs><marker id="end842" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#546baf"/></marker></defs>
 <g fill="none" stroke="#546baf" strokeWidth="2" markerEnd="url(#end842)">{['M52 32H76','M108 32H140','M222 32H253','M353 32H384','M430 53V90H342','M239 90H150'].map(d=><path key={d} d={d}/>)}</g>
 <g fill="white" stroke="#546baf" strokeWidth="2"><circle cx="92" cy="32" r="16"/><rect x="140" y="11" width="82" height="42" rx="6"/><rect x="253" y="11" width="100" height="42" rx="6"/><rect x="384" y="11" width="92" height="42" rx="6"/><rect x="239" y="70" width="103" height="40" rx="6"/></g>
 <g fill="#22366e" fontSize="18" textAnchor="middle">{['指令','Σ','放大器','伺服电机','工作台','转角测量','？'].map((s,i)=><text key={s} x={[25,92,181,303,430,290,125][i]} y={i>4?96:38}>{s}</text>)}</g></svg>}</div>
}
function Solution({id}:{id:string}){
 const [cn,eng,key,why,whyEn]=questions[id],src=context(id),i=sectionFor(id)
 const opts=key.includes('~')?key.split('~'):[]
 return <div className="explain842"><p>{why}</p>
 <details><summary>中英对照</summary><p>{cn}</p>{[18,19].includes(+id.split('-')[0])&&en(units[+id.split('-')[0]][3])}{src?.eng&&en(src.eng)}{en(eng)}{en(whyEn)}{opts.length>0&&<p>{opts.map(x=>/^[^a-zA-Z0-9]+\//.test(x)?x.replace('/',' · '):x).join('　')}</p>}</details>
 <details><summary>复习讲义 · {units[i][0]}</summary><Theory i={i}/></details></div>
}
type Sheet={index:number,start:number,end:number,at:number,values:string[],finished?:number}
const sheetKey='control842-mock-v1'
function Exam({sheet,setSheet,finish,leave,redo}:{sheet:Sheet,setSheet:(s:Sheet)=>void,finish:(s:Sheet)=>void,leave:()=>void,redo:(list:string[])=>void}){
 const {index,at,values,end,finished}=sheet
 const qs=paperIds[index],paper=papers[index],q=qs[at]
 const [now,time]=useState(()=>Date.now()),[ask,confirm]=useState(false),[pad,show]=useState(false)
 const field=useRef<HTMLInputElement>(null)
 const ref=useRef(sheet);ref.current=sheet
 useEffect(()=>{
 if(finished)return
 function tick(){const t=Date.now();time(t);if(t>=end&&!ref.current.finished)finish(ref.current)}
 const h=setInterval(tick,500);tick()
 return ()=>clearInterval(h)
 },[end,finished])
 useEffect(()=>{field.current?.focus({preventScroll:true});window.scrollTo(0,0)},[at,finished])
 const missed=qs.filter((id,j)=>!correct(values[j],questions[id][2]))
 if(finished)return <main className="report842"><div className="row"><h1>{paper.name}</h1><button onClick={leave}>返回模考</button></div>
 <div className="panel"><strong className="grade">{(qs.length-missed.length)*10} / {qs.length*10}</strong>
 <p>答对 {qs.length-missed.length} 问 · 未答 {values.filter(x=>!x.trim()).length} 问 · 用时 {Math.ceil((finished-sheet.start)/60000)} 分钟</p>
 {missed.length>0&&<button className="primary" onClick={()=>redo(missed)}>订正 {missed.length} 问</button>}</div>
 <h3>逐题解析</h3>{qs.map((id,j)=>{const [cn,,key]=questions[id],bad=missed.includes(id)
 return <details key={id} className="panel"><summary><small className={bad?'miss':'hit'}>{j+1}　{bad?'0 分':'10 分'}</small>　{cn}</summary><p>作答　{values[j]||'未作答'}　　正确答案　{key.split('~')[0]}</p><Solution id={id}/></details>})}</main>
 const secs=Math.max(0,Math.ceil((end-now)/1000)),[cn,,key]=questions[q]
 const opts=key.includes('~')?key.split('~'):[]
 if(opts.length)opts.push(...opts.splice(0,(at+index)%opts.length))
 const invalid=!!values[at].trim()&&!opts.length&&!Number.isFinite(num(values[at]))
 function change(v:string){if(Date.now()>=end)return finish(sheet);const a=values.slice();a[at]=v;setSheet({...sheet,values:a})}
 function move(j:number){if(Date.now()>=end)return finish(sheet);confirm(false);setSheet({...sheet,at:j})}
 return <main className="lesson"><div className="row"><button onClick={leave}>暂离（继续计时）</button><b>{paper.name}</b><strong className={secs<300?'miss':'timer842'}>{Math.floor(secs/60)}:{String(secs%60).padStart(2,'0')}</strong></div>
 <progress value={values.filter(v=>v.trim()).length} max={qs.length}/>
 <div className="work"><section className="panel"><div className="row"><b>第 {at+1} / {qs.length} 问 · 10 分</b><button onClick={()=>show(!pad)}><PenLine size={17}/>{pad?'收起':'草稿'}</button></div>
 <h2>{cn}</h2>
 <form onSubmit={e=>{e.preventDefault();if(!invalid){if(at<qs.length-1)move(at+1);else confirm(true)}}}>
 {opts.length?<div className="choices">{opts.map(o=><button type="button" key={o} aria-pressed={values[at]===o} onClick={()=>change(o)}>{o}</button>)}</div>:<input aria-label="模考答案" key={q} maxLength={32} ref={field} placeholder="数字或分数" autoComplete="off" value={values[at]} onChange={e=>change(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault()}}/>}
 {invalid&&<p className="miss">请输入有效数字或分数。</p>}
 <div className="row"><button type="button" disabled={!at} onClick={()=>move(at-1)}>上一问</button><button type="button" onClick={()=>change('')}>清空</button><button className="primary" disabled={invalid}>{at===qs.length-1?'检查答卷':'下一问'}</button></div></form>
 <div className="sheet842">{qs.map((id,j)=><button key={id} onClick={()=>move(j)} className={values[j].trim()?'filled':''} aria-current={at===j}>{j+1}</button>)}</div>
 {ask?<div className="hint">还有 {values.filter(v=>!v.trim()).length} 问未答，交卷后无法修改。<div className="row"><button onClick={()=>confirm(false)}>继续检查</button><button className="primary" onClick={()=>finish(sheet)}>确认交卷</button></div></div>:<button className="more" onClick={()=>confirm(true)}>交卷评分</button>}</section>
 {pad&&<Pad q={'mock-'+sheet.start+'-'+q} key={q}/>}</div></main>
}

const tabs=['今日','路线','练习','复习','实验','我的','教材','真题','模考'],tabsEN=['Today','Path','Practice','Review','Lab','Profile','Text','Papers','Mock'],icons=[Home,Map,NotebookPen,RotateCcw,Activity,ChartNoAxesColumn,BookOpen,BookMarked,Timer]
const marks=[Thermometer,Workflow,Timer,Calculator,FunctionSquare,Sigma,Workflow,SlidersHorizontal,ChartSpline,Waves,Timer,Target,Compass,Activity,ChartSpline,ChartNoAxesColumn,SlidersHorizontal,Grid2X2,BookMarked,BookMarked]
const key='control842-attempts-v1'
function download(file:string,data:string,type:string){
 const a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(new Blob([data],{type}));document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function Reminder(){
 const [time,set]=useState('19:30')
 useEffect(()=>set(localStorage.getItem('842-reminder')||'19:30'),[])
 function save(){
 const d=new Date(),[h,m]=time.split(':').map(Number);d.setHours(h,m,0,0);if(+d<=Date.now())d.setDate(d.getDate()+1)
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 const start=date(d).replaceAll('-','')+'T'+time.replace(':','')+'00'
 localStorage.setItem('842-reminder',time)
 download('Control842.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mercyou Academy//Control842//ZH','BEGIN:VEVENT','UID:842-daily@mercyou.academy','DTSTAMP:'+stamp,'DTSTART:'+start,'DURATION:PT20M','RRULE:FREQ=DAILY','SUMMARY:自动控制原理 · 每日五题','URL:'+location.origin,'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:自动控制原理 · 每日五题','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar;charset=utf-8')
 }
 return <div className="panel"><b>每日提醒 · Daily reminder</b><p>选择当地时间，下载后导入手机日历，开启日历通知。</p><input aria-label="每日提醒时间" type="time" value={time} onChange={e=>set(e.target.value)}/><button disabled={!time} className="more" onClick={save}><Clock3 size={18}/>下载日历提醒 · Calendar</button></div>
}
function read():A[]{return JSON.parse(localStorage.getItem(key)||'[]')}
function merge(a:A[],b:A[]){return Array.from(new globalThis.Map([...a,...b].map(x=>[x.id,x])).values()).sort((a,b)=>a.t-b.t)}
function Pad({q}:{q:string}){
 const ref=useRef<HTMLCanvasElement>(null),drawing=useRef(false),history=useRef<string[]>([])
 const [finger,allowFinger]=useState(false)
 const k='842-pad-'+q
 function restore(src:string){let c=ref.current!,ctx=c.getContext('2d')!;ctx.clearRect(0,0,c.width,c.height);if(!src)return;let i=new Image();i.onload=()=>ctx.drawImage(i,0,0);i.src=src}
 useEffect(()=>restore(localStorage.getItem(k)||''),[k])
 function point(e:React.PointerEvent<HTMLCanvasElement>){let c=e.currentTarget,b=c.getBoundingClientRect();return [(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height] as const}
 function save(){drawing.current=false;try{localStorage.setItem(k,ref.current!.toDataURL())}catch{alert("本机空间不足，草稿未保存")}}
 return <div className="pad"><div className="row"><strong>草稿 · Notes</strong><button aria-pressed={finger} onClick={()=>allowFinger(!finger)}>{finger?'手指书写':'手指滑动'}</button><button onClick={()=>{const s=history.current.pop();if(s){restore(s);localStorage.setItem(k,s)}}}><Undo2 size={18}/>撤销 Undo</button><button onClick={()=>{history.current.push(ref.current!.toDataURL());restore('');save()}}><Trash2 size={18}/>清空 Clear</button></div>
 <canvas style={{touchAction:finger?'none':'pan-y'}} ref={ref} width={1200} height={900} onPointerDown={e=>{if(drawing.current||(!finger&&e.pointerType==="touch"))return;const c=e.currentTarget;c.setPointerCapture(e.pointerId);history.current=history.current.slice(-10).concat(c.toDataURL());drawing.current=true;let g=c.getContext('2d')!;g.lineWidth=5;g.lineCap='round';g.strokeStyle='#263c83';g.beginPath();g.moveTo(...point(e))}} onPointerMove={e=>{if(!drawing.current||!e.currentTarget.hasPointerCapture(e.pointerId))return;let g=e.currentTarget.getContext('2d')!;g.lineTo(...point(e));g.stroke()}} onPointerUp={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))save()}} onPointerCancel={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))save()}}/></div>
}
export default function Page(){
 const [tab,T]=useState(0),[log,L]=useState<A[]>([]),[sync,S]=useState('正在连接'),[session,B]=useState<{list:string[],mode:string,pos:number,score:number,total:number}|null>(null),[input,I]=useState(''),[result,R]=useState<A|null>(null),[pad,P]=useState(false),[day,D]=useState(date()),[err,E]=useState('')
 const [lesson,select]=useState(0),[sheet,put]=useState<Sheet|null>(null),[exam,view]=useState(false)
 const closed=useRef(0)
 function updateSheet(s:Sheet){
 put(s)
 try{localStorage.setItem(sheetKey,JSON.stringify(s))}catch{E('存储空间不足，请保持本页打开。')}
 }
 function finish(s:Sheet){
 if(s.finished||closed.current===s.start)return
 closed.current=s.start
 const t=Math.min(Date.now(),s.end),records=paperIds[s.index].map((q,j)=>{
 const answer=s.values[j].trim()||'未作答'
 return {id:'842-'+s.start+'-'+j,t,q,answer,mode:papers[s.index].name,day:date(new Date(t)),ok:correct(answer,questions[q][2])}
 })
 const all=merge(read(),records)
 try{localStorage.setItem(key,JSON.stringify(all));L(all);send()}catch{alert('本机存储已满，成绩未写入复习记录。')}
 updateSheet({...s,finished:t})
 }
 useEffect(()=>{
 const cached=localStorage.getItem(sheetKey)
 if(cached){const s=JSON.parse(cached);if(paperIds[s.index]?.length===s.values?.length){if(!s.finished&&Date.now()>=s.end)finish(s);else put(s)}}
 const current=localStorage.getItem("842-book")
 if(current&&lessons[+current])select(+current)
 },[])
 useEffect(()=>{if(!sheet||sheet.finished||exam)return
 const h=setTimeout(()=>finish(sheet),Math.max(0,sheet.end-Date.now()))
 return ()=>clearTimeout(h)
 },[sheet,exam])
 function start(index:number){
 const now=Date.now()
 if(sheet&&!sheet.finished)return
 updateSheet({index,start:now,end:now+45*60000,at:0,values:paperIds[index].map(()=>'')})
 view(true);window.scrollTo(0,0)
 }
 function book(i:number){select(i);localStorage.setItem("842-book",String(i));go(6)}
 const busy=useRef(false)
 async function send(){
 D(date());if(busy.current)return;busy.current=true
 try{let done=new Set<string>(JSON.parse(localStorage.getItem('842-sent-v1')||'[]'))
 do{const batch=read().filter(x=>!done.has(x.id)).slice(0,20)
 let res=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(batch),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 let remote:A[]=await res.json();if(!Array.isArray(remote))throw Error()
 let all=merge(read(),remote.filter(a=>Object.hasOwn(questions,a.q)));localStorage.setItem(key,JSON.stringify(all));L(all);done=new Set(remote.map(x=>x.id));localStorage.setItem('842-sent-v1',JSON.stringify([...done]))
 if(all.every(x=>done.has(x.id)))break
 }while(true)
 S('已同步')}catch{S('仅本机')}finally{busy.current=false}
 }
 useEffect(()=>{L(read());send();const timer=setInterval(()=>{if(!document.hidden)send()},60000)
 window.addEventListener('online',send);window.addEventListener('focus',send)
 return()=>{clearInterval(timer);window.removeEventListener('online',send);window.removeEventListener('focus',send)}
 },[])
 const latest=Object.fromEntries(log.map(a=>[a.q,a])),wrong=fullPool.filter(q=>latest[q]&&!latest[q].ok),count=(i:number)=>ids(i).filter(q=>latest[q]?.ok).length
 const pending=units.findIndex((_,i)=>count(i)<5),next=pending<0?0:pending
 const daily=new Set(log.filter(a=>a.day===day&&a.ok).map(a=>a.q)).size,done=pool.filter(q=>latest[q]?.ok).length
 const due=fullPool.filter(q=>latest[q]?.ok&&Date.now()-latest[q].t>=[1,3,7,15,30][Math.min(4,log.filter(a=>a.q===q&&a.ok).length-1)]*86400000)
 const review=[...wrong,...due]
 function unit(i:number,all=false){const left=ids(i).filter(q=>!latest[q]?.ok);begin(!all&&left.length?left:ids(i),units[i][0])}
 function mixed(n=5){
 const picks=pool.slice(0,90).map(q=>({q,seen:latest[q]?.t||0,shuffle:Math.random()}))
 begin(picks.sort((a,b)=>a.seen-b.seen||a.shuffle-b.shuffle).slice(0,n).map(a=>a.q),'随机练习')}
 function go(i:number){B(null);T(i);I('');R(null);E('');window.scrollTo(0,0)}
 function begin(list:string[],mode:string){if(!list.length)return;I('');R(null);E('');B({list,mode,pos:0,score:0,total:list.length});window.scrollTo(0,0)}
 function submit(answer:string){
 if(!session||result)return
 if(answer!=="不会"&&!questions[session.list[session.pos]][2].includes("~")&&!Number.isFinite(num(answer))){E("请输入数字或分数，分母不能为零。");return} E("")
 let q=session.list[session.pos],a={id:crypto.randomUUID(),t:Date.now(),q,answer,mode:session.pos>=session.total?'本轮订正':session.mode,day:date(),ok:correct(answer,questions[q][2])}
 const all=merge(read(),[a]);try{localStorage.setItem(key,JSON.stringify(all))}catch{E('本机存储已满，请先清理草稿。 Storage full. Clear saved notes.');return}
 L(all);R(a);S('同步中');send()
 }
 const field=useRef<HTMLInputElement>(null)
 const advance=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
 if(!session)return
 if(result)advance.current?.focus({preventScroll:true})
 else field.current?.focus({preventScroll:true})
 },[session,result])
 useEffect(()=>{
 if(!result)return
 function enter(e:KeyboardEvent){
 if(e.key!=='Enter'||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 if(e.target instanceof HTMLButtonElement&&e.target!==advance.current)return
 e.preventDefault()
 if(!e.repeat)advance.current?.click()
 }
 window.addEventListener('keydown',enter)
 return ()=>window.removeEventListener('keydown',enter)
 },[result])
 if(exam&&sheet)return <Exam sheet={sheet} setSheet={updateSheet} finish={finish} leave={()=>{view(false);go(8)}} redo={list=>{view(false);T(8);begin(list,'模考订正')}}/>
 if(session){
 const {pos,list,score,mode,total}=session,q=list[pos],retry=pos>=total
 const remaining=list.length-Math.max(total,pos+1)+Number(!!result&&!result.ok)
 function advanceQuestion(){
 if(!session||!result)return
 B({...session,pos:pos+1,list:result.ok?list:[...list,q],score:score+Number(!retry&&result.ok)})
 R(null);I('');E('');window.scrollTo(0,0)
 }
 if(!q)return <main className="finish"><div className="panel"><div className="symbol"><Check/></div><h1>本轮完成 · Complete</h1><h2>首次答对 {score} / {total}</h2>{score<total&&<p>本轮 {total-score} 道错题已全部订正。{en('All mistakes corrected.')}</p>}<p>{sync}</p><button className="primary" onClick={()=>pending<0?mixed():unit(next)}>{pending<0?'综合复习':'继续学习 · '+units[next][0]}</button><button onClick={()=>go(tab)}>返回</button></div></main>
 const [title,,solution]=questions[q],answer=solution.split('~')[0]
 const id=Number(q.split('-')[0]),u=units[sectionFor(q)],options=solution.includes('~')?solution.split('~'):[]
 if(options.length)options.push(...options.splice(0,(id*7+Number(q.split('-')[1])+1)%options.length))
 return <main className="lesson"><div className="row"><button onClick={()=>go(tab)} aria-label="退出"><X/></button><b>{retry?'本轮订正 · Retry':mode}</b><small>{retry?'剩余 '+(list.length-pos)+' 题':(pos+1)+' / '+total}</small></div>
 <progress max={total} value={new Set(list.filter((k,i)=>(i<pos||result&&i===pos)&&latest[k]?.ok)).size}/>
 <div className="work"><section className="panel"><div className="row"><label>{id<18?'第 '+(id+1)+' 关':id<20?'综合训练':id<20+sets.length?context(q)?.kind:'模拟练习'}</label><button onClick={()=>P(!pad)}><PenLine size={17}/>{pad?'收起 · Hide':'草稿 · Notes'}</button></div>
 <Stem id={q}/><h2>{title}</h2>
 <form onSubmit={e=>{e.preventDefault();if(input.trim()&&!result)submit(input.trim())}}>
 {options.length?<div className="choices">{options.map(o=><button type="button" key={o} onClick={()=>{I(o);submit(o)}} disabled={!!result} className={result&&o===answer?'yes':input===o?'no':''}>{/^[^a-zA-Z0-9]+\//.test(o)?(result?o.replace('/',' · '):o.split('/')[0]):o}</button>)}</div>:<>
 <input ref={field} enterKeyHint="go" autoComplete="off" onKeyDown={e=>{if(e.key==='Enter'&&e.repeat)e.preventDefault()}} aria-label="答案" value={input} maxLength={32} placeholder="数字或分数 · Number or fraction" disabled={!!result} onChange={e=>I(e.target.value)}/>
 {!result&&<><div className="keys">{['−','/','.'].map(v=><button type="button" key={v} onClick={()=>I(input+v)}>{v}</button>)}<button type="button" onClick={()=>I('')}>清空 · Clear</button></div>
 <button className="primary" disabled={!input.trim()}>提交答案 · Check</button></>}</>}
 {!result&&<button type="button" onClick={()=>submit('不会')}>还不会，看看解析 · Show solution</button>}</form>{err}
 {result&&<><div role="status" className={result.ok?'yes':'no'}><b>{result.ok?'回答正确 · Correct':'答案 · Answer '+answer+' · 本轮末尾重做 / Retry at the end'}</b><Solution id={q}/></div><button ref={advance} className="primary" onClick={advanceQuestion}>{pos+1<total?'下一题 · Next':remaining?(retry?'继续订正':'开始订正')+' · Retry ('+remaining+')':'查看结果 · Results'}</button></>}</section>
 {pad&&<Pad key={q} q={q}/>}</div></main>
 }
 function tile(i:number,all=false){
 const Icon=marks[i]
 return <button key={i} className="tile" onClick={()=>unit(i,all)}><span className={'badge c'+i%3}><Icon size={23}/></span><span className="left"><b>{i<18?String(i+1).padStart(2,'0')+'　':''}{units[i][0]}</b>{en(units[i][1])}</span>{count(i)===5?<Check color="#178c73"/>:<small>{count(i)} / 5</small>}<ChevronRight size={17}/></button>
 }
 const groups=['反馈控制与数学准备','系统建模与方框图','时域性能与稳定性','根轨迹与频域分析','校正与状态空间','综合训练']
 const chapters=[[0,1,2,3],[4,5,6,7],[8,9,10,11,12],[13,14,15],[16,17],[18,19]]
 const detail=(q:string)=>{const [zh,english,solution,cn,en]=questions[q];return {q,zh,english,answer:solution.split('~')[0],options:solution.includes('~')?solution.split('~'):[],explanation:cn,explanationEN:en}}
 const goal=Math.min(daily,5)
 return <><header><div className="bar"><button onClick={()=>go(0)} className="brand"><img width="36" height="36" src="/favicon.svg" alt=""/>Mercyou <span>Academy</span></button>
 <nav>{[0,6,7,8,2,3,1,4,5].map(i=>{const t=tabs[i],Icon=icons[i];return <button className={tab===i?'active':''} key={t} onClick={()=>go(i)}><Icon size={20}/><span>{t}<small>{tabsEN[i]}</small></span></button>})}</nav>
 <button className="sync" onClick={send}>{sync==='仅本机'?<CloudOff size={18}/>:<Cloud size={18}/>}{sync}</button></div></header>
 <main>{err&&<p role="alert">{err}</p>}<div className="row"><h1>{['自动控制原理','学习路线','自由练习','错题与复习','响应实验室','学习记录','教材精讲','真题练习','限时模考'][tab]}</h1><span className="course">苏大控制工程 · 842</span></div>
 {tab===6&&<>
 <p className="note">参照胡寿松《自动控制原理》第六版知识体系编写的自学讲义，按本站 18 关排列。考试范围以报考当年大纲为准。</p>
 <div className="book842"><aside className="panel"><label htmlFor="chapter842">目录　{lesson+1} / 18</label>
 <select id="chapter842" value={lesson} onChange={e=>book(+e.target.value)}>{lessons.map((_,i)=><option key={i} value={i}>{i+1}　{units[i][0]}</option>)}</select>
 <div>{lessons.map((_,i)=><button key={i} aria-current={lesson===i} onClick={()=>book(i)}><small>{String(i+1).padStart(2,'0')}</small>{units[i][0]}</button>)}</div></aside>
 <div className="panel"><Theory i={lesson}/><div className="row nav842"><button disabled={lesson===0} onClick={()=>book(lesson-1)}>上一讲</button><button className="primary" onClick={()=>unit(lesson,true)}>课后练习 · 5 题</button><button disabled={lesson===17} onClick={()=>book(lesson+1)}>下一讲</button></div>
 {sets.map((s,i)=>{const list=paperIds[i].filter(id=>topic[id]===lesson);return list.length?<button key={s.name} className="more" onClick={()=>begin(list,s.name)}>{s.kind} · {s.name} · {list.length} 问</button>:null})}
 {lesson===9&&<button className="more" onClick={()=>go(4)}>打开二阶响应实验</button>}</div></div></>}
 {tab===7&&<><p className="note">按公开资料重述并拆成可判分的小问。来源和改编范围见各组说明，解析为本站编写。</p>
 <div className="shelf842">{sets.map((s,i)=><section className="panel" key={s.name}><div className="row"><strong>{s.kind}</strong><small>掌握 {paperIds[i].filter(q=>latest[q]?.ok).length} / {s.rows.length} 问</small></div><h2>{s.name}</h2><p>{s.note}</p>
 <div className="row"><button className="primary" onClick={()=>begin(paperIds[i],s.name)}>开始练习</button><a href={s.url} target="_blank" rel="noreferrer">查看出处</a></div></section>)}</div></>}
 {tab===8&&<><p className="note">原创短卷，每卷 45 分钟，15 问共 150 分。每问按最终答案计 10 分，不计过程分。可跳题、回看和改答，到时自动交卷。</p>
 {sheet&&<div className="panel row resume842"><div><b>{papers[sheet.index].name}</b><p>{sheet.finished?'上次成绩　'+paperIds[sheet.index].filter((q,j)=>correct(sheet.values[j],questions[q][2])).length*10+' / 150':'已答 '+sheet.values.filter(x=>x.trim()).length+' 问 · '+new Date(sheet.end).toLocaleTimeString()+' 截止'}</p></div><button className="primary" onClick={()=>view(true)}>{sheet.finished?'查看解析':'继续模考'}</button></div>}
 <div className="shelf842">{mocks.map((m,j)=><div key={m.name} className="panel"><strong><Timer size={16}/> 45 分钟</strong><h2>{m.name}</h2><p>{m.note}</p><button className="primary" disabled={!!sheet&&!sheet.finished} onClick={()=>start(sets.length+j)}>开始模考</button></div>)}</div>
 <p className="note">答题卡保存在本机，暂离后继续计时。新开一卷会替换上次答题卡，已交卷的作答仍保留在学习记录里。</p></>}
 {tab===0&&<>
 <section className="hero"><div className="over"><BookOpen size={18}/>{pending<0?'综合复习':next<18?'第 '+(next+1)+' 关　/　18':'综合训练 '+(next-17)}</div>
 <h2>{pending<0?'随机复习':units[next][0]}</h2><div className="heroEN">{pending<0?'Mixed review':units[next][1]}</div>
 <button onClick={()=>pending<0?mixed():unit(next)}><Play fill="currentColor" size={16}/>{pending<0?'开始复习':count(next)?'继续学习':'开始学习'} · {pending<0?5:5-count(next)} 题</button></section>
 <div className="quick842">{[6,7,8].map((i,j)=>{const Icon=icons[i];return <button key={i} className="panel" onClick={()=>i===6?book(next<18?next:lesson):go(i)}><span className={'badge c'+j}><Icon/></span><span className="left"><b>{['教材精讲','真题练习','限时模考'][j]}</b><small>{['18 讲 · 例题与推导','苏大 842 选题与外校题','2 套 · 交卷后评分'][j]}</small></span></button>})}</div>
 <div className="columns"><section><div className="row"><h3>学习路线 · Path</h3><button className="more" onClick={()=>go(1)}>全部关卡</button></div>
 <div className="panel list">{units.map((_,i)=>i).slice(Math.min(next,16),Math.min(next,16)+4).map(i=>tile(i))}</div></section>
 <section><h3>今日目标 · Daily goal</h3><div className="panel goal"><div className="ring" style={{background:'conic-gradient(#3854d8 '+goal*20+'%,#e9edfc 0)'}}><strong>{goal*20}%</strong></div><div><b>{goal} / 5 题</b><p>{goal===5?'今日目标已完成':'再答对 '+(5-goal)+' 题完成目标'}</p></div></div>
 <button className="panel review" onClick={()=>go(3)}><span className="badge c2"><RotateCcw/></span><span className="left"><b>待复习 · Review</b><small>{wrong.length} 道错题 · {due.length} 道到期</small></span><ChevronRight size={18}/></button>
 <button className="panel review" onClick={()=>go(4)}><span className="badge c1"><Activity/></span><span className="left"><b>响应实验室 · Lab</b><small>调节阻尼，观察振荡</small></span><ChevronRight size={18}/></button></section></div></>}
 {tab===1&&<><p className="note">18 个基础关卡 · 2 组综合题 · 已掌握 {done} / 100 题</p>
 {chapters.map((g,j)=><section key={j}><h3>{groups[j]}</h3><div className="panel list">{g.map(i=>tile(i))}</div></section>)}
 <p className="note">参考胡寿松《自动控制原理》第六版的知识体系。以上均为原创练习，2028 级考试范围以当年官方目录和大纲为准。温控参数仅用于教学。</p></>}
 {tab===2&&<><div className="actions"><button className="primary" onClick={()=>mixed()}><Shuffle size={18}/>随机 5 题</button><button onClick={()=>mixed(10)}>综合自测 · 10 题</button></div>
 <h3>综合训练 · Case studies</h3><div className="panel list">{tile(18,true)}{tile(19,true)}</div>
 <h3>按知识点重练 · Practice</h3><div className="panel list">{units.slice(0,18).map((_,i)=>tile(i,true))}</div></>}
 {tab===3&&<><p className="note">先订正错题，再按 1、3、7、15、30 天的间隔复习。答错的题会在本轮末尾再次出现。</p>
 {review.length?<><button className="primary" onClick={()=>begin(review.slice(0,5),'错题与复习')}>复习 {Math.min(5,review.length)} 题</button><div className="panel list">{review.map(q=><button className="tile" key={q} onClick={()=>begin([q],'单题复习')}><span className="left"><small>{latest[q].ok?'到期复习':'上次作答 · '+latest[q].answer}</small>{questions[q][0]}{en(questions[q][1])}</span><ChevronRight/></button>)}</div></>:<div className="panel finish"><Target size={36}/><h2>暂无待复习题目</h2><button className="primary" onClick={()=>go(2)}>自由练习 · Practice</button></div>}</>}
 {tab===4&&<><Lab/><button className="primary" onClick={()=>unit(9,true)}>练习二阶系统 · Practice</button></>}
 {tab===5&&<><div className="columns"><section><h3>学习进度 · Progress</h3><div className="panel"><b>已掌握 {fullPool.filter(q=>latest[q]?.ok).length} / {fullPool.length} 题</b><progress max={fullPool.length} value={fullPool.filter(q=>latest[q]?.ok).length}/><p>累计作答 {log.length} 次 · {log.length?'正确率 '+Math.round(100*log.filter(a=>a.ok).length/log.length)+'%':'暂无记录'}</p>
 <p>同一账号可同步控制课作答记录。换设备前请确认显示「已同步」。手写草稿仅保存在当前浏览器。</p><button onClick={send} className="more"><Cloud size={18}/>{sync} · 立即同步</button><br/>
 <button className="more" onClick={()=>download('Academy-Control842-'+date()+'.json',JSON.stringify({course:'Control842',version:1,attempts:log,questions:fullPool.map(q=>({...detail(q),stem:context(q)?.text||units[+q.split("-")[0]]?.[2],source:context(q)?.url}))},null,2),'application/json')}><Download size={18}/>导出记录和题库 · JSON</button></div></section><section><h3>学习安排 · Schedule</h3><Reminder/></section></div>
 <h3>最近作答 · History</h3><div className="panel list">{log.length?log.slice(-30).reverse().map(a=><button key={a.id} className="tile" onClick={()=>begin([a.q],'重做')}><span className="left"><small>{a.day} · {a.mode} · {a.ok?'正确':'错误'} · {a.answer}</small>{questions[a.q][0]}{en(questions[a.q][1])}</span><ChevronRight size={16}/></button>):<p className="note">完成第一道题后，这里会显示记录。</p>}</div></>}
 </main></>
}

