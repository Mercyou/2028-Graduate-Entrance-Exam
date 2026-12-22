import {getChatGPTUser} from '../../chatgpt-auth'
import {getDb} from '@/db'
import {events} from '@/db/schema'
import {eq} from 'drizzle-orm'
export async function POST(req:Request){
 const u=await getChatGPTUser()
 if(!u)return new Response(null,{status:401})
 if(req.headers.get('content-type')!=='application/json')return new Response(null,{status:415})
 const rows=await req.json()
 if(!Array.isArray(rows)||rows.length>20||rows.some(a=>!a||typeof a.id!=='string'||a.id.length>60||typeof a.q!=='string'||!Number.isSafeInteger(a.t)||typeof a.answer!=='string'||typeof a.ok!=='boolean'||typeof a.day!=='string'||JSON.stringify(a).length>6000))return new Response(null,{status:400})
 const db=getDb()
 if(rows.length)await db.insert(events).values(rows.map(a=>({owner:u.userId,id:a.id,body:JSON.stringify(a)}))).onConflictDoNothing()
 const all=await db.select({body:events.body}).from(events).where(eq(events.owner,u.userId))
 return Response.json(all.map(x=>JSON.parse(x.body)),{headers:{'Cache-Control':'no-store'}})
}

