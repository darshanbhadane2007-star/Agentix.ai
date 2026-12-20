import {createClient} from '@supabase/supabase-js'
export const auth=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_ANON_KEY).auth
export const useRouter=()=>({push:(s:string)=>location.assign(s),back:()=>history.back()})
export const usePathname=()=>location.pathname
export let accountEmail=''
export async function current(){const s=(await auth.getSession()).data.session;accountEmail=s?.user.email||'';return s}
export async function logout(){await auth.signOut(); location.replace('/login')}
export async function cloudFetch(path:string,opts:RequestInit={}){
 const s=await current()
 if(!s)throw Error('Sign in required')
 const headers=new Headers(opts.headers);headers.set('Authorization','Bearer '+s.access_token)
 const r=await fetch(path,{...opts,headers})
 if(r.status===401)location.replace('/login')
 if(!r.ok){if(opts.method==='POST')alert('The operation was not saved. Reload and check your data.');throw Error('Request failed '+r.status)}
 return r
}
