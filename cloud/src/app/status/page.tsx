import useSWR from 'swr'
export default function Status(){
 const {data,error,isValidating,mutate}=useSWR('/api/health',async path=>{
  const response=await fetch(path,{cache:'no-store'})
  const health=await response.json()
  if(typeof health.auth!=='boolean'||typeof health.gateway!=='boolean')throw Error()
  return health
 },{shouldRetryOnError:false})
 return <main className="max-w-xl p-6 mx-auto my-16 space-y-6">
  <h1 className="text-3xl font-bold">Service status</h1>
  <div role="status">{isValidating?'Checking services…':error?'Unable to check services.':data&&<>
   <p>Sign-in service · {data.auth?'Reachable':'Unavailable'}</p>
   <p>Database gateway · {data.gateway?'Reachable':'Unavailable'}</p>
  </>}</div>
  <p className="text-textMuted">This check does not read or write your workspace.</p>
  <button disabled={isValidating} className="px-4 py-2 bg-surface border border-border rounded" onClick={()=>mutate()}>Check again</button>
 </main>
}
