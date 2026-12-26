// Rebuild question banks and self-contained HTML. No access to account data is needed.
const fs=require('node:fs'), path=require('node:path')
const {buildSync}=require('esbuild')
const assert=require('node:assert/strict')
const root=path.join(__dirname,'..')
const nodePaths=[path.join(__dirname,"node_modules"),...(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)]
const subjects=['302-数学二','842-自动控制原理','204-英语二']
const read=f=>fs.readFileSync(f,'utf8')
const save=(dir,name,obj)=>{
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(path.join(dir,name),typeof obj==='string'?obj:JSON.stringify(obj,null,2)+'\n')
}
function bundle(dir,code,node=false){
  return buildSync({stdin:{contents:code,loader:'tsx',resolveDir:dir},nodePaths,
    platform:node?'node':'browser',format:node?'cjs':'iife',bundle:true,write:false,
    target:node?'node22':'es2020',minify:!node,jsx:'automatic',
    define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
}
function evaluate(dir,body){
  const mod={exports:{}}
  const code=bundle(dir,body,true)
  new Function('require','module','exports',code)(require,mod,mod.exports)
  return mod.exports
}
function bank(k,src,dir){
  if(k===0){
    const {regular,exams,chapters}=evaluate(src,read(path.join(__dirname,'math-export.tsx')))
    save(dir,'练习.json',regular)
    save(dir,'历年精选.json',exams)
    save(dir,'关卡.json',chapters)
    console.log('Math',chapters.length,Object.keys(regular).length,Object.keys(exams).length)
  }else if(k===1){
    const {pool,units,questions}=evaluate(src,"export {pool,units,questions} from './bank'")
    const sets=units.map(([title,titleEN,tip,tipEN],i)=>({title,titleEN,tip,tipEN,
      rows:pool.filter(q=>q.startsWith(i+'-')).map(id=>{
        const [prompt,promptEN,key,why,whyEN]=questions[id]
        const options=key.split('~')
        return {id,prompt,promptEN,answer:options[0],options:options.length===1?[]:options,why,whyEN}
      })}))
    save(dir,'练习.json',sets.slice(0,18))
    save(dir,'综合题.json',sets.slice(18))
    const data=evaluate(src,"export {papers,paperIds} from './papers'; export {lessons} from './reader'")
    save(dir,'教材讲义.json',data.lessons.map((row,i)=>({unit:units[i][0],content:row})))
    save(dir,'真题与模拟.json',data.papers.map(({rows,...meta},i)=>({...meta,rows:rows.map(([topic,prompt,promptEN,key,why,whyEN],j)=>({id:data.paperIds[i][j],unit:units[topic][0],prompt,promptEN,answer:key.split('~')[0],options:key.includes('~')?key.split('~'):[],why,whyEN}))})))
    console.log('Control',sets.length,pool.length+data.paperIds.flat().length)
  }else{
    const {units,tasks,essays,papers}=evaluate(src,"export {units,tasks,essays,papers} from './course'")
    save(dir,'练习.json',units)
    save(dir,'写作.json',essays)
    save(dir,'历年试题链接.json',papers)
    console.log('English',units.length,tasks.length,essays.length)
  }
}
function standalone(dir,sub,k){
  const src=path.join(dir,'源码','app')
  const inline=(s)=>s.replace(/(['"])\/([\w-]+\.svg)\1/g,(_,quote,name)=>quote+'data:image/svg+xml;base64,'+fs.readFileSync(path.join(dir,'源码','public',name)).toString('base64')+quote)
  let page=read(path.join(src,'page.tsx'))
  const start=page.indexOf(' async function send()')
  const end=page.indexOf(' useEffect(()=>{L(read())',start)
  assert(start>=0&&end>start,'Check the sync adapter')
  page=page.slice(0,start)+" function send(){D(date());S('仅本机');L(read())}\n"+page.slice(end)
  page=inline(page.replace(/^.*navigator\.serviceWorker.*$/gm,'')
    .replace(/<h3>设备与同步[^]*?<\/button><\/div>/,'<h3>本地记录 · Local progress</h3><div className="panel"><p>记录与草稿仅保存在当前浏览器。清理浏览器数据前请导出记录。</p><button onClick={()=>{const a=document.createElement("a");a.download="Math-II.json";a.href=URL.createObjectURL(new Blob([JSON.stringify({attempts:read()},null,2)],{type:"application/json"}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}}>导出记录 · Export</button></div>')
    .replace(/同一账号可同步控制课作答记录。[^<]*/,'作答记录与手写草稿只保存在当前浏览器。')
    .replace('答题记录和已提交的作品随账号同步。草稿只保存在当前浏览器。','记录和草稿仅保存在当前浏览器。')
    .replaceAll('立即同步','刷新记录').replaceAll('点击同步','刷新本机记录')
    .replaceAll('同步中','保存中').replaceAll('正在连接','仅本机'))
  const css=inline(read(path.join(src,'globals.css')))
  const js=bundle(src,page+"\nimport {createRoot} from 'react-dom/client'; createRoot(document.getElementById('root')).render(<Page/>)")
  assert(!js.includes('/api/progress'))
  const html='<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Mercyou Academy · '+sub+'</title><style>'+css+'</style></head><body><div id="root"></div><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>'
  save(dir,'离线练习.html',html)
  bank(k,src,path.join(dir,'题库'))
}
subjects.forEach((sub,k)=>{if(!process.argv[2]||sub.startsWith(process.argv[2]))standalone(path.join(root,sub),sub.replace(/^(204|302)-/,''),k)})
