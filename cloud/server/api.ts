import {scope} from './auth'
import {memoryStore as sample} from '../src/lib/store'
import * as traces from '../routes/traces/route'
import * as detail from '../routes/traces/[id]/route'
import * as ingest from '../routes/ingest/route'
import * as incidents from '../routes/incidents/route'
import * as replay from '../routes/incidents/[id]/replay/route'
import * as replays from '../routes/replays/route'
import * as stats from '../routes/overview/stats/route'
import * as regression from '../routes/regression-tests/route'
import * as releases from '../routes/releases/route'
import * as approve from '../routes/releases/[id]/approve/route'
import * as reject from '../routes/releases/[id]/reject/route'
const endpoints:any={traces,ingest,incidents,replays,'overview/stats':stats,'regression-tests':regression,releases}
const service=process.env.SUPABASE_URL!,key=process.env.SUPABASE_PUBLISHABLE_KEY!
async function upstream(url:string,init:RequestInit) {
 return fetch(url,{...init,signal:AbortSignal.timeout(8000)})
}
export default async function api(req:any,res:any) {
 const start=Date.now()
 res.setHeader('X-Content-Type-Options','nosniff')
 try {return await handle(req,res)}
 catch(err){
   const timeout=err instanceof Error && err.name==='TimeoutError'
   return res.status(timeout?504:503).json({error:timeout?'Workspace timed out':'Workspace unavailable'})
 } finally {
   console.info(JSON.stringify({event:'workspace_request',method:req.method,status:res.statusCode,elapsedMs:Date.now()-start}))
 }
}
async function handle(req:any,res:any) {
 res.setHeader('Cache-Control','private, no-store')
 const url=new URL(req.url,'https://localhost'),route=url.searchParams.get('route')||url.pathname.slice(5)
 const headers={apikey:key,Authorization:req.headers.authorization||'', 'Content-Type':'application/json'}
 const reply=(status:number,error:string)=>res.status(status).json({error})
 if(!key||!service)return reply(503,'Missing service configuration')
 if(route==='health'){
   if(req.method!=='GET')return reply(405,'Method not allowed')
   const [identity,database]=await Promise.all([
     upstream(service+'/auth/v1/health',{headers:{apikey:key}}),
     upstream(service+'/rest/v1/agentix_workspaces?select=revision&limit=0',{headers:{apikey:key},method:'HEAD'})
   ])
   const dbReachable=database.ok || [401,403].includes(database.status)
   return res.status(identity.ok&&dbReachable?200:503).json({auth:identity.ok,gateway:dbReachable})
 }
 if(!['POST','GET'].includes(req.method))return reply(405,'Method not allowed')
 if(req.method==='POST' && Buffer.byteLength(JSON.stringify(req.body??{}))>100000)return reply(413,'Trace too large')
 if(!headers.Authorization.startsWith('Bearer '))return reply(401,'Sign in required')
 const auth=await upstream(service+'/auth/v1/user',{headers})
 if(auth.status>=500)return reply(503,'Identity service unavailable')
 if(!auth.ok)return reply(401,'Session expired')
 const user=await auth.json()
 if(!user.id)return reply(401,'Invalid session')
 const db=service+'/rest/v1/agentix_workspaces?user_id=eq.'+encodeURIComponent(user.id)
 const rows=await upstream(db+'&select=payload,revision',{headers})
 if(!rows.ok)return reply(503,'Data unavailable')
 const [row]=await rows.json()
 const fresh=()=>JSON.parse(JSON.stringify(sample).replaceAll('org_acme_1',user.id))
 const state=row?.payload||fresh()
 let result:any
 if(route==='seed'&&req.method==='POST'){
   if(row)return reply(409,'This workspace already exists')
   result=Response.json({initialized:true})
 } else if(route==='audit'&&req.method==='GET') result=Response.json(state.auditLogs)
 else {
   const segments=route.split('/')
   const [root,id,action]=segments
   if(segments.some(s=>!s)||segments.length>3||(root==='traces'&&segments.length>2))return reply(404,'Unknown operation')
   const handlers:any=Object.hasOwn(endpoints,route)?endpoints[route]:root==='traces'&&id?detail:root==='incidents'&&action==='replay'?replay:root==='releases'&&action==='approve'?approve:root==='releases'&&action==='reject'?reject:null
   if(!handlers)return reply(404,'Unknown operation')
   if(!handlers[req.method])return reply(405,'Method not allowed')
   const body=req.method==='GET'?undefined:JSON.stringify(req.body||{})
   if(body&&body.length>100000)return reply(413,'Trace too large')
   const request=new Request(url,{method:req.method,body,headers:{'content-type':'application/json','x-real-ip':user.id}})
   result=await scope.run({state,user},()=>handlers[req.method](request,{params:Promise.resolve({id})}))
 }
 if(req.method==='POST'&&result.ok){
  const written=await upstream(row?db+'&revision=eq.'+row.revision:service+'/rest/v1/agentix_workspaces',{method:row?'PATCH':'POST',headers:{...headers,Prefer:'return=representation'},body:JSON.stringify({user_id:user.id,revision:(row?.revision||0)+1,updated_at:new Date().toISOString(),payload:state})})
  if(!written.ok&&written.status!==409)return reply(503,'Workspace could not be saved')
  if(!written.ok||!(await written.json()).length)return reply(409,'Could not save. Refresh and retry.')
 }
 return res.status(result.status).json(await result.json())
}
