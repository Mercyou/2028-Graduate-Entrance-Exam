'use client'
import {useEffect,useRef,useState} from 'react'
import {BookOpen,ArrowRight,ChevronRight,Check,Cloud,Flame,Home,Map,NotebookPen,RotateCcw,ChartNoAxesColumn,Lock,X,Trash2,PenLine,Target,Zap,Clock3,Triangle,FunctionSquare,Infinity as Inf,Sigma,Divide,Grid2X2,CloudOff,Undo2} from 'lucide-react'
import {Coach} from './coach'
import {units,papers,practiceIds,isJudge,selectMixed,credit,test,questions,correct} from './lessons'
import {names,tips,english} from './english'
import {chapters,order,courses,books} from './chapters'
const en=(text:string)=><span lang="en" className="translation">{text}</span>
function pair(s:string){const [c,e]=s.split('|');return <>{c}{en(e)}</>}
function modeName(m:string){
const modes:Record<string,string>={'起点测试':'Placement','本轮订正':'Retry','综合复习':'Mixed review','随机练习':'Random','真题练习':'Exam','错题与复习':'Review','单题复习':'Review','重做':'Retry'}
return modes[m]?m+' · '+modes[m]:m.includes('年数学二')?m+' · Math II':m
}
const tabsEN=['Today','Path','Practice','Review','Profile','Exams']
type A={id:string,t:number,q:string,answer:string,ok:boolean,mode:string,day:string}
const date=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const tabs=['今日','路线','练习','复习','我的','真题'],icons=[Home,Map,NotebookPen,RotateCcw,ChartNoAxesColumn,BookOpen],marks=[Divide,Sigma,Triangle,FunctionSquare,ChartNoAxesColumn,Inf,PenLine,Sigma,Grid2X2]
const key='mercyou-attempts-1'
function read():A[]{return JSON.parse(localStorage.getItem(key)||'[]')}
function merge(a:A[],b:A[]){return Array.from(new globalThis.Map([...a,...b].map(x=>[x.id,x])).values()).sort((a,b)=>a.t-b.t)}
function Pad({q}:{q:string}){
 const ref=useRef<HTMLCanvasElement>(null),drawing=useRef(false),history=useRef<string[]>([])
 const k='pad-'+q
 function restore(src:string){let c=ref.current!,ctx=c.getContext('2d')!;ctx.clearRect(0,0,c.width,c.height);if(!src)return;let i=new Image();i.onload=()=>ctx.drawImage(i,0,0);i.src=src}
 useEffect(()=>restore(localStorage.getItem(k)||''),[k])
 function point(e:React.PointerEvent<HTMLCanvasElement>){let c=e.currentTarget,b=c.getBoundingClientRect();return [(e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height] as const}
 function save(){drawing.current=false;try{localStorage.setItem(k,ref.current!.toDataURL())}catch{}}
 return <div className="pad"><div className="row"><strong>草稿 · Notes</strong><small>仅本机 · Local</small><button onClick={()=>{const s=history.current.pop();if(s){restore(s);localStorage.setItem(k,s)}}}><Undo2 size={18}/>撤销 Undo</button><button onClick={()=>{history.current.push(ref.current!.toDataURL());restore('');save()}}><Trash2 size={18}/>清空 Clear</button></div>
 <canvas ref={ref} width={1200} height={900} onPointerDown={e=>{if(drawing.current)return;const c=e.currentTarget;c.setPointerCapture(e.pointerId);history.current=history.current.slice(-10).concat(c.toDataURL());drawing.current=true;let g=c.getContext('2d')!;g.lineWidth=5;g.lineCap='round';g.strokeStyle='#263c83';g.beginPath();g.moveTo(...point(e))}} onPointerMove={e=>{if(!drawing.current||!e.currentTarget.hasPointerCapture(e.pointerId))return;let g=e.currentTarget.getContext('2d')!;g.lineTo(...point(e));g.stroke()}} onPointerUp={save} onPointerCancel={save}/></div>
}
export default function Page(){
 const [tab,T]=useState(0),[log,L]=useState<A[]>([]),[sync,S]=useState('正在连接'),[session,B]=useState<{list:string[],mode:string,pos:number,score:number,total:number}|null>(null),[input,I]=useState(''),[result,R]=useState<A|null>(null),[pad,P]=useState(false),[day,D]=useState(date()),[err,E]=useState('')
 const busy=useRef(false)
 async function send(){
 D(date());if(busy.current)return;busy.current=true
 try{let done=new Set<string>(JSON.parse(localStorage.getItem('sent-v1')||'[]'))
 do{const batch=read().filter(x=>!done.has(x.id)).slice(0,20)
 let res=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(batch),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 let remote:A[]=await res.json();if(!Array.isArray(remote))throw Error()
 let all=merge(read(),remote);localStorage.setItem(key,JSON.stringify(all));L(all);done=new Set(remote.map(x=>x.id));localStorage.setItem('sent-v1',JSON.stringify([...done]))
 if(all.every(x=>done.has(x.id)))break
 }while(true)
 S('已同步')}catch{S('仅本机')}finally{busy.current=false}
 }
 useEffect(()=>{L(read());send();const timer=setInterval(()=>{if(!document.hidden)send()},60000)
 window.addEventListener('online',send);window.addEventListener('focus',send)
 if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{if(!navigator.serviceWorker.controller)return;const urls=['/','/ridge.svg','/icon.png','/favicon.svg',...performance.getEntriesByType('resource').map(e=>e.name).filter(u=>/\.(js|css)(\?|$)/.test(u)&&u.startsWith(location.origin))];await Promise.allSettled(urls.map(u=>fetch(u)))}).catch(()=>{})
 return()=>{clearInterval(timer);window.removeEventListener('online',send);window.removeEventListener('focus',send)}
 },[])
 const latest=Object.fromEntries(log.map(a=>[a.q,a])),wrong=Object.keys(latest).filter(q=>!latest[q].ok),count=(i:number)=>credit(i,latest)
 const checked=Object.fromEntries(log.filter(a=>a.mode==='起点测试').map(a=>[a.q,a])),pending=test.filter(q=>!checked[q])
 let skip=0;if(!pending.length)while(skip<5&&checked[test[skip]].ok)skip++
 let next=order.findIndex((id,i)=>i>=skip&&count(id)<5);if(next<0)next=order.length
 const current=chapters.findIndex(c=>c[3].includes(order[next]))
 const mixed=(pool:number[],n=5)=>selectMixed(pool,latest,n)
 const chapterTest=(pool:number[])=>begin(mixed(pool),'章节自测 · Quiz')
 const daily=log.filter(x=>x.day===day),days=new Set(log.map(a=>a.day)),xp=log.filter(a=>a.ok).length*10
 let streak=0,d=new Date();if(!days.has(date(d)))d.setDate(d.getDate()-1);while(days.has(date(d))){streak++;d.setDate(d.getDate()-1)}
 const due=Object.keys(latest).filter(q=>!papers[q]).filter(q=>{const a=latest[q];if(!a.ok)return true;let n=0;for(let i=log.length-1;i>=0;i--){if(log[i].q!==q)continue;if(!log[i].ok)break;n++};return Date.now()-a.t>=[1,3,7,15,30][Math.min(n-1,4)]*86400000}).sort((a,b)=>Number(latest[a].ok)-Number(latest[b].ok)||latest[a].t-latest[b].t)
 function reviewSet(items:string[]){
 const seen=new Set<string>()
 const ordered=items.filter(q=>{const id=q.split('-')[0];if(seen.has(id))return false;seen.add(id);return true})
 return [...ordered,...items.filter(q=>!ordered.includes(q))].slice(0,5)
 }
 function go(i:number){B(null);T(i);I('');R(null);E('');window.scrollTo(0,0)}
 function begin(list:string[],mode:string){if(!list.length)return;I('');R(null);E('');B({list,mode,pos:0,score:0,total:list.length});window.scrollTo(0,0)}
 function unit(i:number){const pool=practiceIds(i),left=pool.filter(q=>!latest[q]?.ok)
 const list=count(i)<5?left.slice(0,5-count(i)):pool.slice().sort((a,b)=>(latest[a]?.t||0)-(latest[b]?.t||0)).slice(0,5)
 begin(list,units[i][0])}
 function start(){if(pending.length)begin(pending,'起点测试');else if(next<units.length)unit(order[next]);else begin(mixed(order),'综合复习')}
 function submit(answer:string){
 if(!session||result)return
 let q=session.list[session.pos],a={id:crypto.randomUUID(),t:Date.now(),q,answer,mode:session.pos>=session.total?'本轮订正':session.mode,day:date(),ok:correct(answer,questions[q][1])}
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
 if(e.target instanceof HTMLElement&&e.target.closest('summary,details'))return
 if(e.target instanceof HTMLButtonElement&&e.target!==advance.current)return
 e.preventDefault()
 if(!e.repeat)advance.current?.click()
 }
 window.addEventListener('keydown',enter)
 return ()=>window.removeEventListener('keydown',enter)
 },[result])
 if(session){
 const {pos,list,score,mode,total}=session,q=list[pos],retry=pos>=total
 const remaining=list.length-Math.max(total,pos+1)+Number(!!result&&!result.ok)
 function advanceQuestion(){
 if(!session||!result)return
 B({...session,pos:pos+1,list:result.ok?list:[...list,q],score:score+Number(!retry&&result.ok)})
 R(null);I('');E('');window.scrollTo(0,0)
 }
 if(!q)return <main className="finish"><div className="panel"><div className="symbol"><Check/></div><h1>本轮完成 · Complete</h1><h2>首次答对 · First try {score} / {total} · +{total*10} XP</h2>{score<total&&<p>本轮 {total-score} 道错题已全部订正 · All corrected</p>}<p>{mode==='起点测试'?'建议从「'+units[order[skip]][0]+'」开始。测试通过的前置关卡已解锁。':'本轮记录已保存。'}{en(mode==='起点测试'?'Start with '+names[order[skip]]+'. Earlier levels are unlocked.':'Your answers have been saved.')}</p><button className="primary" onClick={()=>go(tab===5?5:1)}>{tab===5?'返回历年真题 · Exams':'查看学习路线 · Path'} <ArrowRight/></button><button onClick={()=>go(0)}>返回今日 · Today</button></div></main>
 const [questionEN,solutionEN,topicEN]=english[q]
 const id=Number(q.split('-')[0])
 const [title,answer,explain]=questions[q],u=papers[q]?[q.slice(0,4)+' 数学二 · 第 '+q.slice(5)+' 题','']:units[Number(q.split('-')[0])]
 return <main className="lesson"><div className="row"><button onClick={()=>go(tab)} aria-label="退出"><X/></button><b>{retry?'错题订正 · Retry':modeName(mode)}</b><small>{retry?`剩余 ${list.length-pos} 题`:`${pos+1} / ${total}`}</small></div><progress max={total} value={score+(retry?pos-total:0)+Number(!!result?.ok)}/>
 <div className="work"><section className="panel"><div className="row"><label>{u[0]}{en(topicEN||names[id])}</label><button onClick={()=>P(!pad)}><PenLine size={17}/>{pad?'收起 · Hide':'草稿 · Notes'}</button></div>
 {!isJudge(q)&&!result&&mode===u[0]&&+q.split('-')[1]<5&&<p className="hint">{u[1]}{en(tips[id])}</p>}
 <h2>{title}{en(questionEN)}</h2>{retry&&<p className="hint">再独立做一次，答对即可完成订正。{en("Try again on your own. A correct answer clears this item.")}</p>}
 {isJudge(q)?<div className="judge"><button disabled={!!result} className={result?.answer==='1'?'selected':''} onClick={()=>submit('1')}>正确 · True</button><button disabled={!!result} className={result?.answer==='0'?'selected':''} onClick={()=>submit('0')}>错误 · False</button></div>:<form onSubmit={e=>{e.preventDefault();if(input.trim()&&!result)submit(input.trim())}}>
 <input ref={field} enterKeyHint="go" onKeyDown={e=>{if(e.key==="Enter"&&e.repeat)e.preventDefault()}} aria-label="答案" value={input} maxLength={32} placeholder="数字或分数 · Number or fraction" disabled={!!result} onChange={e=>I(e.target.value)}/>
 {!result&&<><div className="keys">{['−','/','.'].map(v=><button type="button" key={v} onClick={()=>I(input+v)}>{v}</button>)}<button type="button" onClick={()=>I('')}>清空 · Clear</button></div>
 <button className="primary" disabled={!input.trim()}>提交答案 · Check</button><button type="button" onClick={()=>submit('不会')}>还不会，看看解析 · Show solution</button></>}
 </form>}{err}
 {result&&<><div role="status" className={result.ok?'yes':'no'}><b>{result.ok?'回答正确 · Correct  +10 XP':'答案 · Answer '+(isJudge(q)?answer==='1'?'正确':'错误':answer)+' · 本轮末尾重做 / Retry at the end'}</b></div><Coach q={q} input={result.answer}/><button ref={advance} className="primary" onClick={advanceQuestion}>{pos+1<total?'下一题 · Next':remaining?(retry?'继续订正':'开始订正')+' · Retry ('+remaining+')':'查看结果 · Results'} <ArrowRight/></button></>}</section>
 {pad&&<Pad key={q} q={q}/>}</div></main>
 }

 function tile(i:number,free=false){const Icon=marks[i%marks.length],locked=!free&&order.indexOf(i)>next&&count(i)===0,completed=count(i)===5
 return <button className="tile" key={i} disabled={locked} onClick={()=>unit(i)}><span className={'badge c'+i%3}><Icon/></span><span className="left"><small>第 {order.indexOf(i)+1} 关 · Level {order.indexOf(i)+1}</small><b>{units[i][0]}</b>{en(names[i])}</span><span className="dim">{completed?'5 / 5':count(i)+' / 5'}</span>{locked?<Lock size={17}/>:completed?<Check color="#18886b"/>:<ChevronRight size={19}/>}</button>}
 const h=['今日学习','学习路线','自由练习','错题复习','学习记录','历年真题'][tab],idx=Math.min(next,units.length-3)
 const last=log.slice(-8).reverse()
 const solved=Object.values(latest).sort((a,b)=>b.t-a.t)
 return <><header><div className="bar"><div className="brand"><img src="/favicon.svg" width="36" height="36" alt=""/>Mercyou <span>Academy</span></div>
 <nav>{tabs.map((n,i)=>{let Icon=icons[i];return <button className={tab===i?'active':''} key={n} onClick={()=>go(i)}><Icon size={20}/><span>{n}<small lang="en">{tabsEN[i]}</small></span></button>})}</nav>
 <div className="stats"><Flame fill="#ff965d" color="#f47538" size={20}/>{streak} 天<Zap size={18} fill="#ffc551" color="#eca924"/>{xp} XP</div></div></header>
 <main><div className="row"><h1>{h}{en(tabsEN[tab])}</h1><button className="sync" onClick={send}>{sync==='仅本机'?<CloudOff size={16}/>:<Cloud size={17}/>}<span>{sync}<small style={{display:'block',fontSize:11}}>{sync==='已同步'?'Synced':sync==='仅本机'?'Local':'Syncing'}</small></span></button></div>
 {tab===0&&<>
 <div className="hero"><div className="over"><BookOpen size={17}/> 考研数学二 <span>·</span> Math II</div>
 <h2>{pending.length?'数学起点测试':next<units.length?units[order[next]][0]:'综合复习'}</h2>
 <p>{pending.length?'从五道小题开始，找到适合你的起点。':next<units.length?'第 '+(next+1)+' 关 · 从上次的进度继续练习。':'基础路线已通关，再来巩固五道题。'}</p>
 <div className="heroEN">{pending.length?'Placement · 5 questions':names[order[next]]||'Mixed review'}</div>
 <button onClick={start}>{pending.length===5?'开始测试 · Start':pending.length?'继续测试 · Resume':next<units.length?'开始练习 · Start':'开始复习 · Review'}<ArrowRight size={20}/></button></div></>}
 {tab===1&&<div className="note">每天一关，先看对应教材或课程，再做 5 题，错题当轮订正。每章结束做一次自测和书面题。{pending.length>0&&<button onClick={start}>去测试 · Start →</button>}{en('Study one level a day. Read or watch first, solve five questions and correct errors. Finish each chapter with a quiz and a written solution.')}</div>}
 {tab===2&&<button className="primary" onClick={()=>begin(mixed([33,34,10,11,12,13,35,36,37]),"极限专项")}>极限混合练习 · 5 题</button>}
 {tab===2&&<div className="note">任选章节，答对计入路线。随机练习优先选没做过的题，每轮尽量分散到不同知识点。{en("Choose any level. Correct answers count toward your path.")}</div>}
 {tab<3&&<div className="columns"><section><div className="row"><h3>{tab===0?'学习路线 · Path':'数学二 · '+units.length+' 关 / Levels'}</h3>{tab===0&&<button className="more" onClick={()=>go(1)}>全部关卡 · All <ChevronRight size={16}/></button>}</div>
 {tab===0?<div className="panel list">{order.slice(idx,idx+3).map(i=>tile(i))}</div>:chapters.map(([cn,title,chapter,pool,goal,goalEN,proof,key],j)=>{
 const book=j>5?2:j===4?1:0
 const links=j>5?[4]:j===4?[2,3]:j===3||j===5?[1]:[0]
 const done=pool.filter(i=>count(i)===5).length
 return <details key={j} className="panel chapter" open={j===(current<0?0:current)}>
 <summary><span className="chapterN">{String(j).padStart(2,'0')}</span><span>{cn}{en(title)}</span><small>{done}/{pool.length}</small></summary>
 <div className="guide"><p>{goal}{en(goalEN)}</p>
 <div className="resources"><a target="_blank" rel="noreferrer" href={books[book]}>{book===2?'同济线代 7 版':'同济高数 8 版'} · {j?'第 '+chapter+' 章':'预备知识'} ↗{en((book===2?'Linear Algebra':'Calculus')+(j?' · Ch. '+chapter:' · Prep'))}</a>
 {links.map(k=><a key={k} target="_blank" rel="noreferrer" href={'https://www.icourse163.org/course/'+courses[k]}>同济{j>5?'线代':'高数 '+(k+1)} ↗{en('Video course')}</a>)}</div></div>
 {pool.map(i=>tile(i,tab===2))}
 <div className="guide"><button className="more" onClick={()=>chapterTest(pool)}>章节自测 · Quiz <ArrowRight size={16}/></button>
 <details className="written"><summary>书面题 · Written practice</summary><p>{pair(proof)}</p>
 <details><summary>写完再核对 · Check your work</summary><p>{pair(key)}</p></details></details></div></details>})}
 {tab===2&&<button className="primary" onClick={()=>begin(mixed(order),'随机练习')}>随机 5 题 · Random</button>}</section>
 <section>{tab!==0&&<>
 <h3>备考计划 · Study plan</h3><div className="panel plan">
 <strong>01　基础 · Learn</strong><p>按路线推进，每周 5 天学新课，1 天回顾，1 天补漏。{en('Five study days, one review day and one catch-up day per week.')}</p>
 <strong>02　强化 · Practice</strong><p>章节自测首次答对不足八成，先重做薄弱关卡。每周写一道完整推导。{en('Below 80% on the first try? Revisit weak levels. Write one full solution each week.')}</p>
 <button className="more" onClick={()=>begin([...mixed(chapters.slice(1,6).flatMap(c=>c[3]),8),...mixed(chapters.slice(6).flatMap(c=>c[3]),2)],'综合自测 · Mixed quiz')}>综合自测 · 10 questions →</button>
 <strong>03　真题 · Exam practice</strong><p>考前 8 周按年份练习，配合完整试卷限时训练。记录失分步骤，隔天重做。{en('In the final eight weeks, use timed full papers alongside the extracts. Note lost steps and retry the next day.')}</p>
 <button className="more" onClick={()=>go(5)}>历年精选 · Past questions →</button>
 <a href="https://www.kuaiyizhi.cn/zh-cn/exams/kaoyan/higher-mathematics-2/2026/" target="_blank" rel="noreferrer">2026 数学二大纲整理版 ↗{en('Syllabus reference · 2026')}</a>
 <small>以报考年度官方大纲为准。教材和课程按本章范围选读，书面题自行核对。{en('Check the official syllabus for your exam year. Study the relevant sections only. Self-check written work.')}</small></div></>}
 <h3>今日目标 · Daily goal</h3><div className="panel goal"><div className="ring" style={{background:'conic-gradient(#3b54d9 '+Math.min(daily.length*20,100)+'%,#e9edfc 0)'}}><strong>{Math.min(100,daily.length*20)}%</strong></div><div><b>{daily.length} / 5 题</b><p>{daily.length>=5?'今日目标已完成 · Done':'还差 '+(5-daily.length)+' 题 · '+(5-daily.length)+' left'}</p></div></div>
 <button className="panel review" onClick={()=>go(3)}><span className="badge c2"><RotateCcw/></span><span className="left"><b>待复习 · Review</b><small>{due.length} 道题 · {wrong.filter(q=>!papers[q]).length} 道错题{en(due.length+' due · '+wrong.filter(q=>!papers[q]).length+' mistakes')}</small></span><ChevronRight size={18}/></button></section></div>}
 {tab===5&&<>
 <div className="note">考研数学二 · 填空精选 · 共 {Object.keys(papers).length} 题<br/>按公开解析整理题意，非官方整卷。可单题练习或按年作答，进度独立于关卡。{en("Selected Math II questions, adapted from public solutions. Practice by year or individually. Progress is separate from levels.")}</div>
 <div className="years">{[2026,2025,2024,2023,2022].map(y=>{
 const qs=Object.keys(papers).filter(k=>k.startsWith(String(y)))
 return <section key={y} className="panel list"><div className="row paper"><b>{y} 年 · {qs.filter(k=>latest[k]?.ok).length}/{qs.length}</b><a target="_blank" rel="noreferrer" href={'https://github.com/wangziyu1234/Mathematics-II-/blob/main/'+y+'年考研数学二答案与解析.md'}>参考解析 · Source ↗</a></div>
 {qs.map(k=><button key={k} className="tile" onClick={()=>begin([k],'真题练习')}><span className="left">第 {k.slice(5)} 题 · Q{k.slice(5)} · {papers[k][3]}{en(english[k][2])}</span>{latest[k]?.ok?<Check color="#18886b"/>:latest[k]?<small>待订正 · Retry</small>:<ChevronRight size={18}/>}</button>)}
 <button className="more paper" onClick={()=>begin(qs,y+' 年数学二')}>练习本年 {qs.length} 题 · Practice <ArrowRight size={17}/></button></section>
 })}</div></>}
 {tab===3&&<><div className="note">真题请在「真题」页复习。其余错题答对后移出错题本，之后按 1、3、7、15、30 天间隔复习。{en("Review past exam items under Exams. Corrected practice items return in 1, 3, 7, 15 and 30 days.")}</div>
 {due.length?<><button className="primary" onClick={()=>begin(reviewSet(due),'错题与复习')}>复习 {Math.min(5,due.length)} 题 · Review</button><div className="panel list">{due.map(q=><button className="tile" key={q} onClick={()=>begin([q],'单题复习')}><span className="left"><small>{latest[q].ok?'到期复习 · Due':'上次作答 · Last answer '+latest[q].answer}</small>{questions[q][0]}{en(english[q][0])}</span><ChevronRight/></button>)}</div></>:<div className="panel finish"><Target size={38}/><h2>暂时没有待复习的题 · All caught up</h2><button className="primary" onClick={()=>go(2)}>自由练习 · Practice</button></div>}</>}
 {tab===4&&<><section className="panel"><div className="row"><h3>累计 {log.length} 次作答 · Attempts</h3><b>{log.length?Math.round(log.filter(a=>a.ok).length/log.length*100)+'% 正确率':'尚无记录'}</b></div>
 <p>学习 {days.size} 天 · 累计答对 {Object.keys(latest).length-wrong.length} / {Object.keys(questions).length} 道不同的题{en(days.size+" study days · "+(Object.keys(latest).length-wrong.length)+" distinct questions correct")}</p>
 <progress max={Object.keys(questions).length} value={Object.keys(latest).length-wrong.length}/></section>
 <h3>查看解析 · Solutions</h3><div className="panel">{solved.map(a=><details key={a.id} className="worked"><summary>{questions[a.q][0]}</summary><Coach q={a.q} input={a.answer}/></details>)}{!last.length&&<p>完成练习后可直接回看推导。</p>}</div><h3>最近作答 · History</h3><div className="panel list">{last.length?last.map(a=><button key={a.id} className="tile" onClick={()=>begin([a.q],'重做')}><span className="left"><small>{a.day} · {modeName(a.mode)} · {a.ok?'正确 · Correct':'待巩固 · Retry'}</small>{questions[a.q][0]}{en(english[a.q][0])}</span><ChevronRight/></button>):<p className="note">完成第一题后，这里会显示记录。</p>}</div>
 <h3>设备与同步 · Sync</h3><div className="panel"><p>在 iPhone 和 iPad 使用同一个 ChatGPT 账号打开本站。每次提交自动保存，切换设备前点「已同步」刷新。手写内容仅在本机保留。</p><p>离线时可继续在已打开的页面做题。未同步前，请勿清除浏览器数据。{en("Use the same account on both devices and sync before switching. Notes stay on this device. Keep local data until synced.")}</p><button onClick={send} className="more"><Cloud/>立即同步 · Sync now</button></div></>}
 </main></>
}

