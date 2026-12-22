import {questions, papers, units, correct, routeIds} from './lessons'
import {order} from './chapters'
import {english,names} from './english'
import {Coach} from './coach'
import {renderToStaticMarkup} from 'react-dom/server'
const clean=(s:string)=>s.replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"').trim()
export const regular={},exams={}
export const chapters=order.map((id,i)=>({id,level:i+1,title:units[id][0],titleEN:names[id],questions:routeIds(id)}))
for(const [q,[prompt,answer]] of Object.entries(questions)){
 const html=renderToStaticMarkup(<Coach q={q} input="不会"/>)
 const why=Array.from(html.matchAll(/<div class="calc">([^<]+)<\/div>/g),m=>clean(m[1])).join('\n')
 const whyEN=clean(html.match(/<p lang="en">([^<]+)<\/p>/)[1])
 const promptEN=english[q][0]
 if(!why||!whyEN||!promptEN||!correct(answer,answer))throw Error(q)
 const target=papers[q]?exams:regular
 target[q]={prompt,answer,why,promptEN,whyEN}
}