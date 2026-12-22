import {registerHooks} from 'node:module'
import assert from 'node:assert/strict'
registerHooks({resolve(s,c,next){return next(/^\.\/\w+$/.test(s)?s+'.ts':s,c)}})
const {units,questions,routeIds,credit,correct,selectMixed}=await import('./app/lessons.ts')
const {english}=await import('./app/english.ts')
const {order}=await import('./app/chapters.ts')
assert.equal(order.length,84)
const ids=order.flatMap(routeIds)
assert.equal(new Set(ids).size,420)
assert.equal(Object.keys(questions).length,757)
for(let [id,[p,a,w]] of Object.entries(questions)){
 assert(p&&w&&a&&english[id]?.[0]&&english[id]?.[1],id)
 assert(correct(a,a),id)
 if(!/^\d{4}-/.test(id))assert(!/[一-龥]/.test(english[id][0]),id)
}
const old=Object.fromEntries(order.flatMap(i=>[0,1,2,3,4].map(j=>[i+'-'+j,{t:2,ok:true}])))
assert(order.every(i=>credit(i,old)===5))
let latest={}
for(let i=0;i<50;i++){
 let s=selectMixed(order,latest)
 assert.equal(new Set(s.map(q=>q.split('-')[0])).size,5)
 for(const q of s){assert(!latest[q]);latest[q]={ok:true,t:i+1}}
}
console.log(ids.length,new Set(ids.map(q=>questions[q][0])).size,ids.filter(q=>q.endsWith('-8')&&questions[q][1]==='1').length)
console.log('Checks passed')

