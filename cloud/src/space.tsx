import {lazy,useState,useEffect} from 'react'
import {auth,current} from './cloud'
import Dashboard from './app/app/layout'
const pages=Object.fromEntries(Object.entries(import.meta.glob('./app/app/**/page.tsx')).map(([path,loader])=>[path,lazy(loader)]))
export function Space(){
 const [busy,setBusy]=useState(false)
 const [signed,setSigned]=useState<boolean|null>(null),[msg,message]=useState(''),[up,signup]=useState(false)
 useEffect(()=>{current().then(s=>setSigned(!!s)).catch(()=>setSigned(false))
 const {data}=auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT')location.replace('/login')})
 return ()=>data.subscription.unsubscribe()},[])
 if(signed===null)return <p>Checking session…</p>
 if(!signed)return <form className="max-w-md mx-auto my-16 p-8 space-y-6" onSubmit={async e=>{
 e.preventDefault();if(busy)return;setBusy(true);let input=new FormData(e.currentTarget);let info={email:String(input.get('email')),password:String(input.get('password'))}
 message('Checking account…')
 try{const {data,error}=up?await auth.signUp(info):await auth.signInWithPassword(info)
 if(error)message(error.message);else if(!data.session)message('Check your email to confirm your address. Then return here to sign in.');else location.replace(location.pathname.startsWith('/app/')?location.pathname:'/app/overview')}catch{message('Could not reach account service.')}finally{setBusy(false)}
 }}><a href="/" className="text-blue-400">← Agentix</a><h1 className="text-3xl">{up?'Create your account':'Sign in to your workspace'}</h1><p>Use your project services account. Each workspace starts with example traces.</p><label className="block">Email<input name="email" autoComplete="email" className="block w-full p-3 bg-slate-800 rounded" required type="email"/></label><label className="block">Password<input className="block w-full p-3 bg-slate-800 rounded" name="password" autoComplete={up?'new-password':'current-password'} minLength={up?8:1} required type="password"/></label><button disabled={busy} className="bg-blue-600 w-full p-3 rounded">{up?'Create account':'Sign in'}</button><button disabled={busy} type="button" onClick={()=>signup(!up)}>{up?'Sign in instead':'Create account'}</button><p role="status">{msg}</p></form>
 const path=location.pathname.split('/'),id=path[3]
 const key=path[2]==='traces'&&id?'traces/[id]':path[2]||'overview'
 const Page=pages['./app/app/'+key+'/page.tsx']
 return <Dashboard><p className="text-sm mb-2">Starter data included. Replays check recorded spans.</p>{Page?<Page params={{id}}/>:<a href="/app/overview">Return to overview</a>}</Dashboard>
}
