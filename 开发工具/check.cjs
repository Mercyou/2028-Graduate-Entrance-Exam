const fs=require('node:fs')
const assert=require('node:assert/strict')
const {Script}=require('node:vm')
process.chdir(require('node:path').join(__dirname,'..'))
const read=(dir,file)=>JSON.parse(fs.readFileSync(dir+'/题库/'+file+'.json','utf8'))
const [math,ctrl,en]=['302-数学二','842-自动控制原理','204-英语二']
for (const dir of [math,ctrl,en]) {
  const page=fs.readFileSync(dir+'/离线练习.html','utf8')
  assert(!/\/api\/progress|<script[^>]+src=|serviceWorker\.register/.test(page))
  new Script(page.slice(page.indexOf('<script>')+8,page.lastIndexOf('</script>')))
  const sources=fs.readdirSync(dir+'/源码',{recursive:true})
  assert(!sources.some(s=>/(\.env$|\.pem$|node_modules|\.wrangler|\.sites-runtime|\.openai)/.test(s)))
}
const levels=read(math,'关卡'),items=read(math,'练习'),past=read(math,'历年精选')
assert.equal(levels.length,84)
assert.equal(Object.keys(items).length,747)
assert.equal(Object.keys(past).length,10)
const route=levels.flatMap(c=>c.questions)
assert.equal(route.length,420)
assert.equal(new Set(route.map(q=>items[q].prompt)).size,420)
const groups=[...read(ctrl,'练习'),...read(ctrl,'综合题')]
assert.equal(groups.length,20)
const controls=groups.flatMap(s=>s.rows)
assert.equal(new Set(controls.map(q=>q.id)).size,100)
for(const q of [...controls,...Object.values(items),...Object.values(past)]){
  assert(q.prompt&&q.promptEN&&q.answer&&q.why&&q.whyEN)
  if(q.options?.length)assert(q.options.includes(q.answer))
}
const english=read(en,'练习')
assert.equal(english.length,84)
assert.equal(read(en,'写作').length,4)
const tasks=english.flatMap(u=>u.rows)
assert.equal(new Set(tasks.map(q=>q.id)).size,420)
for(const [i,u] of english.entries()){
  assert.equal(u.rows.length,5)
  for(const q of u.rows){
    assert.equal(q.u,i)
    assert(q.zh&&q.en&&q.why&&q.reason&&q.options.includes(q.answer),q.id)
    assert.equal(new Set(q.options).size,q.options.length,q.id)
  }
}
console.log('Passed: 757 Math II, 100 Control, 420 English II, 4 writing tasks and 3 offline pages')
