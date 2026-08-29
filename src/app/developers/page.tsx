"use client";
import React, { useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { Terminal, Code2, Globe, Zap, Shield, AlertTriangle, Clock } from "lucide-react";

type Tab = "python" | "node" | "rest";

export default function DevelopersPage() {
  const [activeTab, setActiveTab] = useState<Tab>("python");

  // ── Python SDK (real, working code) ──────────────────────────────
  const pythonInstall = `pip install agentix-sdk`;

  const pythonCode = `import os
from agentix import Agentix, SpanType

# Initialize the client
client = Agentix(
    api_key=os.getenv("AGENTIX_API_KEY"),
    base_url="https://your-agentix.vercel.app"
)

# Decorator-based tracing — all spans are collected and
# submitted automatically when the function returns.
@client.trace_agent(name="customer-support-agent")
def handle_request(user_input: str):
    with client.span("parse_query", SpanType.LLM) as s:
        s.set_model("gpt-4o-mini")
        result = call_llm(user_input)
        s.set_output(result)
        s.set_tokens(input=150, output=40)

    with client.span("db_lookup", SpanType.TOOL) as s:
        data = db.query(result)
        s.set_output(str(data))

    return data

# Call your agent — telemetry is sent in the background
handle_request("What's my account balance?")`;

  // ── Node.js / TypeScript (fetch wrapper) ─────────────────────────
  const nodeInstall = `npm install node-fetch   # or use built-in fetch in Node 18+`;

  const nodeCode = `const AGENTIX_URL = process.env.AGENTIX_URL || "http://localhost:3000";
const API_KEY = process.env.AGENTIX_API_KEY;

async function submitTrace(agentName, spans, durationMs, costUsd, inputTokens, outputTokens) {
  const res = await fetch(\`\${AGENTIX_URL}/api/ingest\`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": \`Bearer \${API_KEY}\`,
    },
    body: JSON.stringify({
      agentName,
      spans,
      durationMs,
      costUsd,
      inputTokens,
      outputTokens,
    }),
  });

  if (!res.ok) throw new Error(\`Ingest failed: \${res.status}\`);
  return res.json(); // { success: true, traceId: "trc_...", status: "OK" }
}

// Example: submit a trace with two spans
await submitTrace(
  "order-processing-agent",
  [
    { name: "intent_classify", type: "llm", durationMs: 320, status: "ok",
      model: "gpt-4o-mini", inputTokens: 150, outputTokens: 40 },
    { name: "inventory_check", type: "tool", durationMs: 890, status: "ok" },
  ],
  1210,   // total duration
  0.003,  // cost USD
  150,    // total input tokens
  40      // total output tokens
);`;

  // ── REST API (curl) ──────────────────────────────────────────────
  const restInstall = `# No SDK needed — just curl or any HTTP client`;

  const restCode = `curl -X POST https://your-agentix.vercel.app/api/ingest \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "agentName": "customer-support-agent",
    "durationMs": 1420,
    "costUsd": 0.0034,
    "inputTokens": 450,
    "outputTokens": 120,
    "spans": [
      {
        "name": "UserQueryParse",
        "type": "llm",
        "durationMs": 320,
        "status": "ok",
        "model": "gpt-4o-mini",
        "inputTokens": 150,
        "outputTokens": 40
      },
      {
        "name": "DatabaseQueryTool",
        "type": "tool",
        "durationMs": 1100,
        "status": "error",
        "output": "Connection timeout after 1000ms"
      }
    ]
  }'`;

  const tabConfig: Record<Tab, { label: string; icon: React.ReactNode; install: string; code: string; installLang: string; codeLang: string }> = {
    python: {
      label: "Python SDK",
      icon: <Code2 className="w-4 h-4" />,
      install: pythonInstall,
      code: pythonCode,
      installLang: "bash",
      codeLang: "python",
    },
    node: {
      label: "Node.js / TypeScript",
      icon: <Terminal className="w-4 h-4" />,
      install: nodeInstall,
      code: nodeCode,
      installLang: "bash",
      codeLang: "typescript",
    },
    rest: {
      label: "REST API (curl)",
      icon: <Globe className="w-4 h-4" />,
      install: restInstall,
      code: restCode,
      installLang: "bash",
      codeLang: "bash",
    },
  };

  const current = tabConfig[activeTab];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 space-y-2 text-sm font-mono text-textMuted border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-6 shrink-0">
        <div className="font-bold text-text mb-4 text-base font-sans">Developer Docs</div>
        <a href="#quickstart" className="block px-3 py-2 rounded-lg bg-surfaceHover text-primary font-medium">Quickstart Guide</a>
        <a href="#python-sdk" className="block px-3 py-2 rounded-lg hover:text-text">Python SDK</a>
        <a href="#node-sdk" className="block px-3 py-2 rounded-lg hover:text-text">Node.js SDK</a>
        <a href="#rest-api" className="block px-3 py-2 rounded-lg hover:text-text">REST Ingestion API</a>
        <a href="#span-types" className="block px-3 py-2 rounded-lg hover:text-text">Span Types Reference</a>
        <a href="#rate-limits" className="block px-3 py-2 rounded-lg hover:text-text">Rate Limits</a>
        <a href="#auto-incidents" className="block px-3 py-2 rounded-lg hover:text-text">Auto Incident Detection</a>
      </aside>

      {/* Main Documentation Area */}
      <main className="flex-1 space-y-10">
        {/* Header */}
        <div id="quickstart">
          <h1 className="text-3xl font-bold text-text mb-2">SDK Integration & Telemetry</h1>
          <p className="text-textMuted text-base">
            Integrate Agentix telemetry into your agent framework in under 2 minutes.
            Choose the Python SDK for decorator-based tracing, Node.js for TypeScript projects,
            or use the REST API directly with any language.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-3 border-b border-border pb-4" id="python-sdk">
          {(Object.keys(tabConfig) as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tab ? "bg-primary text-white" : "bg-surface text-textMuted hover:text-text"
              }`}
            >
              {tabConfig[tab].icon}
              {tabConfig[tab].label}
            </button>
          ))}
        </div>

        {/* Installation */}
        <div>
          <h2 className="text-xl font-bold text-text mb-3">1. Installation</h2>
          <CodeBlock code={current.install} language={current.installLang} />
        </div>

        {/* Code Example */}
        <div id={activeTab === "rest" ? "rest-api" : activeTab === "node" ? "node-sdk" : "python-sdk"}>
          <h2 className="text-xl font-bold text-text mb-3">
            {activeTab === "rest" ? "2. Send a Trace" : "2. Initialize & Trace Your Agent"}
          </h2>
          <CodeBlock code={current.code} language={current.codeLang} />
        </div>

        {/* Span Types Reference */}
        <div id="span-types" className="space-y-4">
          <h2 className="text-xl font-bold text-text">Span Types Reference</h2>
          <p className="text-textMuted text-sm">
            Every span must include a <code className="text-primary bg-surface px-1.5 py-0.5 rounded">type</code> field.
            Agentix uses this to classify spans in the waterfall timeline and trigger incident detection.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { type: "llm", icon: <Zap className="w-4 h-4 text-blue-400" />, desc: "LLM API calls (OpenAI, Anthropic, Gemini)" },
              { type: "tool", icon: <Terminal className="w-4 h-4 text-emerald-400" />, desc: "Tool / function invocations (DB queries, APIs)" },
              { type: "retrieval", icon: <Globe className="w-4 h-4 text-purple-400" />, desc: "Vector search & RAG retrieval steps" },
              { type: "policy", icon: <Shield className="w-4 h-4 text-amber-400" />, desc: "Safety guardrail & policy checks" },
              { type: "error", icon: <AlertTriangle className="w-4 h-4 text-red-400" />, desc: "Explicit error recording" },
            ].map((item) => (
              <div key={item.type} className="flex items-start gap-3 p-3 rounded-lg bg-surface border border-border">
                {item.icon}
                <div>
                  <code className="text-xs font-bold text-text">{item.type}</code>
                  <p className="text-textMuted text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rate Limits */}
        <div id="rate-limits" className="space-y-3">
          <h2 className="text-xl font-bold text-text flex items-center gap-2">
            <Clock className="w-5 h-5 text-textMuted" /> Rate Limits
          </h2>
          <div className="bg-surface border border-border rounded-lg p-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-textMuted">Ingestion endpoint</span>
              <code className="text-primary">30 requests / minute / IP</code>
            </div>
            <div className="flex justify-between">
              <span className="text-textMuted">Status code on limit</span>
              <code className="text-warning">429 Too Many Requests</code>
            </div>
          </div>
        </div>

        {/* Auto Incident Detection */}
        <div id="auto-incidents" className="space-y-3">
          <h2 className="text-xl font-bold text-text flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" /> Automatic Incident Detection
          </h2>
          <div className="bg-surface border border-border rounded-lg p-4 text-sm text-textMuted space-y-2">
            <p>
              When any span in an ingested trace has <code className="text-primary bg-background px-1 py-0.5 rounded">status: &quot;error&quot;</code> or{" "}
              <code className="text-primary bg-background px-1 py-0.5 rounded">type: &quot;error&quot;</code>,
              Agentix automatically:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Marks the trace as <code className="text-red-400">INCIDENT</code></li>
              <li>Creates a <code className="text-amber-400">SEV2</code> incident record linked to the trace</li>
              <li>Triggers configured alert workflows (Slack, Discord, Webhook via n8n)</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
