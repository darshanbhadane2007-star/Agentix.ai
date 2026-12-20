import {lazy,Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import './app/globals.css'
const Space=lazy(()=>import('./space').then(({Space})=>({default:Space})))
const pages=import.meta.glob(['./app/page.tsx','./app/*/page.tsx'])
const route=location.pathname.replace(/\/+$/,'')
const page=pages['./app'+route+'/page.tsx']
const Page=page?lazy(page):null
createRoot(document.getElementById('root')!).render(
 <Suspense fallback={<p role="status" className="p-6">Loading Agentix…</p>}>
 {/^\/(app|login)(\/|$)/.test(route)?<Space/>:<>
  <nav className="flex flex-wrap justify-center gap-4 p-4 bg-surface text-text">
    <a href="/">Agentix</a><a href="/demo">Interactive demo</a><a href="/developers">Developers</a><a href="/app/overview">Open workspace →</a>
  </nav>
  {Page?<Page/>:<main className="p-8">Page not found. <a href="/">Return home</a></main>}
 </>}
 </Suspense>
)
