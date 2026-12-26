'use client'
import {useState,useRef,useEffect} from 'react'
import {BookOpen,House,Map,NotebookPen,RotateCcw,Flame,Cloud,CloudOff,ChevronRight,Check,X,ChartNoAxesColumn,Play,Download,Bell,Clock3,Layers,BookMarked,Languages,TextSearch,PenLine,Mail,ClipboardList,Target,Volume2,BookA,Library,Lightbulb,CalendarDays,ExternalLink,CircleCheck,Shuffle,Headphones,GraduationCap,FileText} from 'lucide-react'
import {examStem,examQuestion,examChoice,reviewChoice,reviewPrompt} from './examView'
import {Explain} from './explain'
import {units,groups,group,bank,tasks,essays,papers} from './course'
const titles=['首页','课程','练习','复习','我的'],icons=[House,Map,NotebookPen,RotateCcw,ChartNoAxesColumn],marks=[BookA,Layers,ClipboardList,TextSearch,BookMarked,Languages,Mail,ChartNoAxesColumn]
const key='english204.history.v1'
function shuffle<T,>(list:T[]){let a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const top=()=>window.scrollTo(0,0)
type Session={list:string[],pos:number,total:number,title:string,score:number,options:string[]}

function download(filename:string,body:string,type:string){
const a=document.createElement('a'),url=URL.createObjectURL(new Blob([body],{type}));a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function Reminder(){
 const [at,set]=useState('20:30')
 function add(){
 const d=new Date(),[h,m]=at.split(':').map(Number);d.setHours(h,m,0,0);if(+d<Date.now())d.setDate(d.getDate()+1)
 const stamp=(d:Date)=>date(d).replaceAll('-','')+'T'+d.toTimeString().slice(0,8).replaceAll(':','')
 download('English204.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mercyou//English204//CN','BEGIN:VEVENT','UID:204-'+(crypto.randomUUID?.()??Date.now()+'-'+Math.random())+'@mercyou','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z','DTSTART:'+stamp(d),'DTEND:'+stamp(new Date(+d+900000)),'RRULE:FREQ=DAILY','SUMMARY:考研英语二 · 每日五题',...(location.protocol==='https:'?['URL:'+location.origin]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:开始练习','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar')
 }
 return <section className="panel box"><h3><Bell/>每日提醒</h3><p>选择当地时间，下载并导入系统日历，即可每天提醒。</p><div className="row"><input aria-label="每日时间" type="time" value={at} onChange={e=>set(e.target.value)}/><button className="soft" onClick={add} disabled={!at}>下载日历</button></div></section>
}
type A={id:string,t:number,q:string,answer:string,ok:boolean,mode:string,day:string}
const date=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function read():A[]{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}}
function merge(a:A[],b:A[]){return Array.from(new globalThis.Map([...a,...b].map(x=>[x.id,x])).values()).sort((a,b)=>a.t-b.t)}
export default function Page(){

 const [tab,T]=useState(0),[log,L]=useState<A[]>([]),[sync,S]=useState('正在连接'),[session,B]=useState<Session|null>(null),[selected,choose]=useState(''),[result,R]=useState<A|null>(null),[day,D]=useState(''),[err,E]=useState(''),[lesson,H]=useState(-1),[essay,W]=useState(-1),[text,F]=useState(''),[marked,M]=useState(false),[checks,C]=useState<boolean[]>([]),[filter,G]=useState(-1)
 const busy=useRef(false)
 async function send(){
 if(location.protocol==="file:"){D(date());S("仅本机");return}
 D(date());if(busy.current)return;busy.current=true
 try{let done=new Set<string>(JSON.parse(localStorage.getItem('sent204-v1')||'[]'))
 do{const batch=read().filter(x=>!done.has(x.id)).slice(0,20)
 let res=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(batch),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 let remote:A[]=await res.json();if(!Array.isArray(remote))throw Error()
 let all=merge(read(),remote);localStorage.setItem(key,JSON.stringify(all));L(all);done=new Set(remote.map(x=>x.id));localStorage.setItem('sent204-v1',JSON.stringify([...done]))
 if(all.every(x=>done.has(x.id)))break
 }while(true)
 S('云端已同步')}catch{S('仅本机')}finally{busy.current=false}
 }
 useEffect(()=>{L(read());send();const timer=setInterval(()=>{if(!document.hidden)send()},60000)
 window.addEventListener('online',send);window.addEventListener('focus',send)
 return()=>{clearInterval(timer);window.removeEventListener('online',send);window.removeEventListener('focus',send)}
 },[])
 const latest=Object.fromEntries(log.map(a=>[a.q,a]))
 const count=(i:number)=>units[i].rows.filter(q=>latest[q.id]?.ok).length
 const done=units.filter((_,i)=>count(i)===5).length
 const current=units.findIndex((_,i)=>count(i)<5),active=current<0?0:current
 const learned=tasks.filter(q=>latest[q.id]?.ok).length,attempted=log.filter(a=>bank[a.q])
 const due=Object.keys(latest).filter(id=>bank[id]).filter(id=>{
   let a=latest[id],n=0
   for(const l of log.slice().reverse())if(l.q===id){if(!l.ok)break;n++}
   return !a.ok||Date.now()-a.t>=[1,3,7,15,30][Math.min(n-1,4)]*86400000
 }).sort((a,b)=>Number(latest[a].ok)-Number(latest[b].ok))
 const mistakes=[...new Set(attempted.filter(a=>!a.ok).map(a=>a.q))]
 const today=new Set(attempted.filter(a=>a.day===day).map(a=>a.q)).size, days=new Set(log.map(a=>a.day))
 let streak=0,d=new Date();if(!days.has(date(d)))d.setDate(d.getDate()-1)
 while(days.has(date(d))){streak++;d.setDate(d.getDate()-1)}
 const q=session?bank[session.list[session.pos]]:undefined
 function go(i:number){B(null);R(null);T(i);H(-1);W(-1);G(-1);choose('');E('');top();window.speechSynthesis?.cancel()}
 function intro(i:number){H(i);B(null);top()}
 function sample(groupId=-1){
  const pool=shuffle(tasks.filter(t=>groupId<0||group(t.u)===groupId)).sort((a,b)=>(latest[a.id]?.t||0)-(latest[b.id]?.t||0))
  const seen=new Set<number>(),picked:string[]=[]
  for(const t of pool)if(!seen.has(t.u)){picked.push(t.id);seen.add(t.u);if(picked.length===5)break}
  return picked
 }
 function begin(list:string[],title:string){
 if(!list.length)return
 B({list,title,total:list.length,pos:0,score:0,options:shuffle(bank[list[0]].options)});H(-1);choose('');R(null);E('');top()
 }
 function start(i:number,all=false){
 let rows=units[i].rows,rest=rows.filter(x=>!latest[x.id]?.ok)
 begin((all||!rest.length?rows:rest).map(x=>x.id),units[i].name)
 }
 function save(id:string,mode:string,answer:string,ok:boolean){
 const a={id:(crypto.randomUUID?.()??Date.now()+'-'+Math.random()),q:id,mode,t:Date.now(),day:date(),answer,ok}
 const all=merge(read(),[a])
 try{localStorage.setItem(key,JSON.stringify(all))}catch{E('Unable to save. Check browser storage.');return}
 L(all);S('同步中');send();return a
 }
 function submit(){
 if(!session||!q)return
 if(!result){
 if(!selected)return
 const a=save(q.id,session.pos>=session.total?'本轮订正':session.title,selected,selected===q.answer)
 if(a)R(a)
 }else{
 const list=result.ok?session.list:session.list.concat(q.id),pos=session.pos+1
 B({...session,list,pos,score:session.score+Number(result.ok&&session.pos<session.total),options:pos<list.length?shuffle(bank[list[pos]].options):[]})
 choose('');R(null);window.speechSynthesis?.cancel();top()
 }
 }
 useEffect(()=>{
 function keydown(e:KeyboardEvent){
 if(e.isComposing||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!q||!session)return
 if(e.key==='Enter'){
 if(e.target instanceof HTMLElement&&e.target.closest('[data-native]'))return
 e.preventDefault();submit()
 }else if(!result&&/^[1-7]$/.test(e.key)){const a=session.options[Number(e.key)-1];if(a)choose(a)}
 }
 document.addEventListener('keydown',keydown);return()=>document.removeEventListener('keydown',keydown)
 })
 function speak(s:string){
 if(!window.speechSynthesis){E('当前浏览器没有英文朗读功能。');return}
 const a=new SpeechSynthesisUtterance(s);a.lang='en-US';a.rate=.92
 a.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')E('朗读暂不可用，请检查设备的英语语音包。')}
 window.speechSynthesis.cancel();window.speechSynthesis.speak(a)
 }
 function write(i:number){W(i);F(localStorage.getItem('draft'+i)??latest['w'+i]?.answer??'');M(false);C([]);top()}
 const close=(label:string)=><div className="row close"><b>{label}</b><button data-native className="circle" aria-label="Exit" onClick={()=>go(tab)}><X/></button></div>
 const error=err&&<p role="alert" className="bad">{err}</p>
 if(essay>=0){
 const w=essays[essay]
 return <main className="slim">{close(essay?"Writing":"Translation")}<div className="sheet"><h2 lang="en">{w.en}{(essay===1||essay===2)&&' Write about 100 words.'}</h2>{marked&&<p>{w.cn}</p>}
 {w.content&&<p className="passage">{w.content}</p>}
 {w.chart&&<div className="chart"><b>Main purpose of library visits</b><p>2019 (light green) · 2024 (dark green)</p>{['Borrowing','Study','Events'].map((t,j)=><div className="bars" key={t}>{t}<div>{[[60,30,10][j],[40,40,20][j]].map((v,k)=><div key={k} style={{width:v+'%'}}>{v}%</div>)}</div></div>)}</div>}
 <textarea aria-label="Your answer" maxLength={3000} placeholder={essay?'Write your answer here…':'Write your Chinese translation here…'} value={text} onChange={e=>{F(e.target.value);localStorage.setItem('draft'+essay,e.target.value);C([]);M(false)}}/>
 <div className="row"><small>Local draft</small><b>{essay?(text.match(/[a-zA-Z]+(?:['’-][A-Za-z]+)*/g)||[]).length+' words':text.trim().length+' characters'}</b></div>
 {!marked?<button className="primary full" disabled={!text.trim()} onClick={()=>M(true)}>Submit answer</button>:<><h3>参考{essay?'范文':'译文'}</h3><p className="passage">{w.sample}</p><h3>逐项自评</h3><p>勾选已做到的项目。可修改原稿后重新对照。</p>{w.check.map((v,i)=><label className="check" key={v}><input type="checkbox" checked={!!checks[i]} onChange={()=>C(w.check.map((_,j)=>i===j?!checks[j]:!!checks[j]))}/>{v}</label>)}
 <button className="primary full" onClick={()=>{if(save('w'+essay,w.title,text,checks.filter(Boolean).length===3)){localStorage.removeItem('draft'+essay);go(4)}}}>保存作品与自评 · {checks.filter(Boolean).length} / 3</button></>}{error}</div></main>
 }
 if(lesson>=0){
 const u=units[lesson],n=count(lesson)
 return <main className="slim">{close('第 '+(lesson+1)+' 关 · '+groups[group(lesson)])}<section className="sheet"><h1>{u.title}</h1><button className="primary full" onClick={()=>start(lesson)}><Play fill="currentColor"/>{n===5?'再次练习':n?'继续练习':'开始答题'} · {n===5?5:5-n} 题</button>{n>0&&n<5&&<button className="text full" onClick={()=>start(lesson,true)}>从头练习全部 5 题</button>}</section></main>
 }
 if(session){
 const {title,pos,total,list,score,options}=session
 const u=units[q?.u??0]
 return <main className="slim">{close("English II")}{!q?<section className="sheet center"><CircleCheck size={56}/><h1>本轮完成</h1><p>首轮答对 {score} / {total} 题{total>score?'，错题已全部订正。':'，全部正确。'}</p>
 {current>=0&&<button className="primary full" onClick={()=>intro(current)}>继续学习 · {units[current].name}</button>}<button className="text full" onClick={()=>go(tab)}>返回{titles[tab]}</button></section>:<>
 <div className="row"><b>{pos>=total?'Review · '+(list.length-pos)+' left':'Question '+(pos+1)+' / '+total}</b></div>
 <progress value={pos} max={list.length}/>
 <div className="sheet quiz">{u.passage&&<><p className="passage">{group(q.u)===2?u.passage.split(/(\(\d\))/).map((part,k)=>part==='('+(u.rows.indexOf(q)+1)+')'?<mark key={k}>{part}</mark>:part):u.passage}</p></>}
 <h2 lang="en">{examStem(q)}</h2>
 {examQuestion(q)&&<p lang="en">{examQuestion(q)}</p>}
 {options.map((v,i)=><button key={v} aria-pressed={v===selected} disabled={!!result} className={'option '+(result?(v===q.answer?'good':v===selected?'bad':''):selected===v?'chosen':'')} onClick={()=>choose(v)}><b>{'ABCDEFG'[i]}</b><span lang="en">{examChoice(q,v)}</span>{result&&v===q.answer&&<Check/>}</button>)}
 {result&&<section className={'feedback '+(result.ok?'good':'bad')} role="status"><b>{result.ok?'回答正确':'本轮末尾再练一次'}</b><p>{reviewPrompt(q)}</p><button data-native className="text" onClick={()=>speak(u.passage||examStem(q).replace('____',q.answer))}><Volume2/>朗读</button>
 <Explain id={q.id} selected={selected}/>
 <details data-native><summary>考点与选项对照</summary><p>{u.tip}</p><p lang="en">{u.guide}</p>{options.map((v,i)=><p key={v}>{'ABCDEFG'[i]} · {reviewChoice(q,v)}</p>)}</details></section>}
 {!result&&!selected&&<button className="text full" onClick={()=>{const a=save(q.id,session.title,'还不会',false);if(a){choose(a.answer);R(a)}}}>Skip</button>}{error}<button className="primary full" disabled={!selected} onClick={submit}>{result?(pos===list.length-1&&result.ok?'完成本轮':'下一题'):'Submit answer'}</button>
 </div></>}</main>
 }
 const unit=units[active],minutes=group(active)<2?5:10
 function tile(i:number){
 const u=units[i],n=count(i),g=group(i),Icon=marks[g]
 return <button key={i} className={'tile '+(i===current?'now':'')} onClick={()=>intro(i)}><span className={'square c'+g}><Icon/></span>
 <span className="grow"><b>{i+1}. {u.name}{current===i&&<em>当前</em>}</b><small>{u.title}</small></span>
 {n===5?<CircleCheck className="green"/>:<small>{n} / 5</small>}<ChevronRight size={18}/></button>
 }
 const goal=<section className="panel box"><div className="row"><h2>今日目标</h2><Target className="green"/></div><div className="goal"><div className="ring" style={{background:'conic-gradient(#0d8968 '+Math.min(today*20,100)+'%,#e6f1ec 0)'}}><strong>{Math.min(today*20,100)}%</strong></div><div><strong>{today} <small>/ 5 题</small></strong><div>{today>=5?'目标已达成':'再练 '+(5-today)+' 题达标'}</div></div></div>
 <div className="week">{Array.from({length:7},(_,j)=>{const a=new Date();a.setDate(a.getDate()-6+j);return <div key={j}><small>{day?'日一二三四五六'[a.getDay()]:'·'}</small><span className={days.has(date(a))?'studied':j===6?'thisday':''}>{days.has(date(a))?<Check size={16}/>:day?a.getDate():'·'}</span></div>})}</div></section>
 const quick=<section className="panel box"><h2>专项训练</h2>{['英译汉','应用文','图表作文'].map((v,i)=>{const Icon=[Languages,Mail,ChartNoAxesColumn][i];return <button className="shortcut" key={v} onClick={()=>write([0,1,3][i])}><Icon/>{v}<ChevronRight size={17}/></button>})}</section>
 const path=<section className="panel"><div className="row heading"><h2>课程路线</h2><button className="text" onClick={()=>go(1)}>全部 {units.length} 关<ChevronRight size={16}/></button></div>
 {units.map((_,i)=>i>=Math.min(units.length-5,active)&&i<Math.min(units.length-5,active)+5&&tile(i))}</section>
 const practice=<section className="panel"><div className="row heading"><h2>翻译与写作</h2><small>实写 · 自评</small></div>{essays.map((e,i)=><button className="tile" key={i} onClick={()=>write(i)}><span className={'square c'+(i+2)}><PenLine/></span><span className="grow"><b>{e.title}</b><small>{latest['w'+i]?(latest['w'+i].ok?'已完成':'建议修改'):i===0?'整段翻译':i===3?'约 150 词':'约 100 词'}</small></span><ChevronRight/></button>)}</section>
 const info=<section className="panel box"><h2>历年真题</h2><p>新东方整理的英语二试题，点击在新窗口查看。站内为原创练习，外部答题不计入进度。</p>{papers.map(([year,url])=><a key={year} href={url} target="_blank" rel="noreferrer">{year} 年英语二<ExternalLink size={16}/></a>)}</section>
 const more=<div className="stack">{goal}{quick}</div>

 return <><header><div className="bar"><button className="brand" onClick={()=>go(0)}><img src="/favicon.svg" width={39} height={39} alt=""/>Mercyou <span>Academy</span></button>
 <nav>{titles.map((t,i)=>{const Icon=icons[i];return <button key={i} className={tab===i?'active':''} onClick={()=>go(i)}><Icon/>{t}{i===3&&due.length>0&&<em>{due.length}</em>}</button>})}</nav>
 <button className="sync" onClick={send} title="点击同步">{sync.includes('本机')?<CloudOff/>:<Cloud/>}{sync}</button></div></header>
 <main><div className="row intro"><h1>{tab===0?'考研英语（二）':titles[tab]}{!tab&&<small>204</small>}</h1><div className="streak"><Flame fill="#ffae51" stroke="#ee8320"/>连续 {streak} 天</div></div>
 {tab===0&&<><section className="hero"><img className="art" alt="" src="/london.svg"/><div className="heroText"><div className="eyebrow"><BookOpen/>{current<0?'课程回顾':'第 '+String(active+1).padStart(2,'0')+' 关'}<i/>{groups[group(active)]}</div><h2>{unit.name}</h2><div className="eng">{unit.title}</div><div className="meta"><Clock3/>约 {minutes} 分钟<i/><ClipboardList/>5 道题</div>
 <button className="primary" onClick={()=>intro(active)}><Play fill="currentColor"/>{current<0?'重新练习':attempted.length?'继续学习':'开始学习'}</button></div></section>
 <div className="cols">{path}{more}</div></>}
 {tab===1&&<div className="cols"><div className="stack"><section className="panel box"><div className="row"><h2>课程进度</h2><b>{done} / {units.length} 关</b></div><progress value={learned} max={tasks.length}/><small>已答对 {learned} / {tasks.length} 题 · 各关可自由选择</small></section>
 <div className="filters">{['全部',...groups].map((g,i)=><button key={g} onClick={()=>G(i-1)} className={filter===i-1?'active':''}>{g}</button>)}</div>
 {groups.map((g,j)=>(filter===-1||filter===j)&&<section className="panel" key={g}><div className="row heading"><h2>{g} <small>{units.filter((_,i)=>group(i)===j).length} 关</small></h2><button className="text" onClick={()=>begin(sample(j),g+'自测')}>随机自测</button></div>{units.map((u,i)=>group(i)===j&&tile(i))}</section>)}</div>{more}</div>}
 {tab===2&&<div className="cols"><div className="stack">{practice}<section className="panel box"><h2>专项选择题</h2><div className="filters">{groups.map((g,j)=><button className="active" key={g} onClick={()=>begin(sample(j),g)}>{g}</button>)}</div></section></div><div className="stack"><section className="panel box"><h2>综合练习</h2><p>优先从 5 个不同关卡各抽一道新题，答错的题在本轮末尾重练。</p><button className="primary full" onClick={()=>begin(sample(),'综合练习')}><Shuffle/>开始练习</button></section>{info}</div></div>}
 {tab===3&&<div className="cols"><section className="panel box"><div className="row"><h2>待复习 · {due.length}</h2>{!!due.length&&<button className="soft" onClick={()=>begin(due.slice(0,10),'到期复习')}>开始复习</button>}</div>
 {!due.length&&<><p>目前没有到期题目。答错的题会在本轮末尾再次出现，答对后隔天再练。</p><button className="soft" onClick={()=>go(1)}>查看课程</button></>}
 {due.map(k=><button key={k} className="record" onClick={()=>begin([k],'单题复习')}><small>{units[bank[k].u].name} · {latest[k].ok?'到期复习':'待订正'}</small>{examStem(bank[k])}</button>)}</section>
 <div className="stack"><section className="panel box"><h2>错题本</h2><p>共错过 {mistakes.length} 题，其中 {mistakes.filter(k=>latest[k].ok).length} 题已订正。连续答对后，依次间隔 1、3、7、15、30 天复习。</p><button disabled={!mistakes.length} className="soft" onClick={()=>begin(mistakes,'历史错题')}>重练历史错题</button></section>{goal}</div></div>}
 {tab===4&&<div className="cols"><div className="stack"><section className="panel box"><h2>学习记录</h2><p>学习 {days.size} 天 · 通过 {done} 关 · 答对 {learned} 道不同的题</p><progress value={learned} max={tasks.length}/><p>答题记录和已提交的作品随账号同步。草稿只保存在当前浏览器。</p><button className="soft" onClick={()=>download('English204-'+day+'.json',JSON.stringify({log,units,essays},null,2),'application/json')}><Download/>导出记录和题库</button></section>
 <section className="panel box"><h2>最近练习</h2>{!log.length&&<p>提交答案后可在这里查看记录。</p>}{log.slice(-30).reverse().map(a=>{const q=bank[a.q];return <details className="record" key={a.id}><summary><small>{a.day} · {q?(a.ok?'答对':'答错'):(a.ok?'自评通过':'待修改')}</small>{q?examStem(q):a.mode}</summary><p className="pre">{a.answer}</p>{q?<>{units[q.u].passage&&<p className="passage">{units[q.u].passage}</p>}<Explain id={q.id} selected={a.answer}/><button className="soft" onClick={()=>begin([q.id],'单题练习')}>重练</button></>:<button className="soft" onClick={()=>write(+a.q.slice(1))}>打开最新稿</button>}</details>})}</section></div><div className="stack">{goal}<Reminder/>{info}</div></div>}
 </main></>
}

