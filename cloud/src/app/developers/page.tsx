export default function Developers(){
 return <main className="max-w-2xl mx-auto p-6 my-12 space-y-6">
  <h1 className="text-3xl font-bold">Record an agent trace</h1>
  <p>Send JSON to POST /api/ingest with your current Supabase session access token. Never include a service key or log the token. Remove sensitive data from your spans first.</p>
  <pre className="rounded-lg bg-surface p-5 text-sm overflow-auto">{`const res = await fetch('/api/ingest', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer ' + session.access_token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    agentName: 'catalog', durationMs: 120, costUsd: 0,
    inputTokens: 0, outputTokens: 0,
    spans: [{
      type: 'tool', name: 'lookup',
      durationMs: 115, status: 'ok'
    }]
  })
})
if (!res.ok) throw Error('Ingestion failed: ' + res.status)
const { traceId } = await res.json()`}</pre>
  <p>Include 1–500 spans and keep the request within 100,000 bytes. Use ok, warning or error for each status. If a concurrent edit returns 409, reload the workspace before retrying.</p>
  <a className="block underline" href="/app/traces">Open traces</a>
 </main>
}
