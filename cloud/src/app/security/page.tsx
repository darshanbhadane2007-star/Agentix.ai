export default function Security(){
 return <main className="max-w-xl p-6 mx-auto my-16 space-y-6">
  <h1 className="text-3xl font-bold">Workspace data</h1>
  <p>Supabase handles sign-in. The API verifies your session and uses your user ID to load your workspace. New accounts start with sample data.</p>
  <p>When you submit a trace, Agentix stores the supplied spans, including any input and output text. Remove passwords, tokens and personal information before sending a trace.</p>
  <p>Replay checks recorded spans for failures. It does not send your prompts to a model or execute tools.</p>
  <a className="block underline" href="/developers">View the ingestion example</a>
 </main>
}
