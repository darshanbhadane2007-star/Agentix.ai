import assert from 'node:assert/strict'
process.env.SUPABASE_URL='https://example.invalid';process.env.SUPABASE_PUBLISHABLE_KEY='test'
const {default:api}=await import('../api/service.mjs')
let db={}
global.fetch=async(url,init)=>{const id=init.headers.Authorization?.slice(7); if(url.includes('/auth/'))return Response.json({id,email:'qa@example.org'})
 if(init.body)db[id]=JSON.parse(init.body)
 return Response.json(db[id]?[db[id]]:[])}
async function call(path,id,body){
 let status,value;await api({url:'/api/'+path,headers:{authorization:id?'Bearer '+id:''},method:body?'POST':'GET',body},{status(s){status=s;return this},setHeader(){},json(v){value=v}})
 console.log(path,status);return {status,value}
}
assert.equal((await call('traces')).status,401)
const a=(await call('overview/stats','alpha')).value.totalTraces;assert.equal(a,0)
const r=await call('ingest','alpha',{spans:[{type:'error',status:'error',durationMs:1,name:'QA'}],durationMs:1,costUsd:0,inputTokens:0,outputTokens:0,agentName:'QA'})
assert.ok(r.value.traceId);assert.equal((await call('overview/stats','alpha')).value.totalTraces,a+1)
assert.equal((await call('overview/stats','beta')).value.totalTraces,a)
assert.equal((await call('traces/'+r.value.traceId,'beta')).status,404)
assert.equal((await call('traces/'+r.value.traceId,'alpha')).status,200)
for(let path of ['incidents','regression-tests','replays','releases','audit'])assert.equal((await call(path,'alpha')).status,200)
assert.equal((await call('health')).status,200)
assert.equal((await call('traces?limit=-1','alpha')).status,400)
assert.equal((await call('traces','alpha')).value.traces[0].spanCount,1)
assert.equal((await call('replays','beta',{traceId:r.value.traceId})).status,404)
const replay=await call('replays','alpha',{traceId:r.value.traceId})
assert.equal(replay.value.replay.durationMs,1)
assert.equal(replay.value.replay.status,'FAILED')
assert.equal((await call('releases','alpha',{title:'empty'})).status,400)
assert.equal((await call('regression-tests','alpha',{})).status,200)
const request=global.fetch
global.fetch=async(url,init)=>init.method==='PATCH'?Response.json([]):request(url,init)
assert.equal((await call('replays','alpha',{traceId:r.value.traceId})).status,409)
global.fetch=async()=>{throw Error('private error')}
assert.deepEqual(await call('traces','alpha'),{status:503,value:{error:'Workspace unavailable'}})
