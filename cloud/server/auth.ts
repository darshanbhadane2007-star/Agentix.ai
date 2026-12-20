import { AsyncLocalStorage } from 'node:async_hooks'
import { randomUUID } from 'node:crypto'
export const scope=new AsyncLocalStorage<any>()
export const secureId=(prefix:string)=>prefix+'_'+randomUUID()
export const secureShortId=secureId
export async function requireSession(){const u=scope.getStore().user;return {ok:true,orgId:u.id,session:{user:u}}}
// Each verified user is the owner of their own workspace only.
export const requireAdmin=requireSession
export const memoryStore=new Proxy({},{get:(_,key)=>scope.getStore().state[key]})
