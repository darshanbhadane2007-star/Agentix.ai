"use client";
import React from "react";
import { CodeBlock } from "@/components/code-block";

export default function PythonSDKDocsPage() {
  const installCode = `pip install agentix-sdk`;

  const quickstartCode = `import os
from agentix import Agentix, SpanType

client = Agentix(
    api_key=os.getenv("AGENTIX_API_KEY"),
    base_url="https://your-agentix.vercel.app"
)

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

    return data`;

  const fullExample = `import os
from agentix import Agentix, SpanType, SpanStatus

# 1. Initialize Client
client = Agentix(
    api_key=os.getenv("AGENTIX_API_KEY"),
    base_url="https://your-agentix.vercel.app",
    async_submit=True   # non-blocking (default)
)

# 2. Full Agent Pipeline with Multiple Span Types
@client.trace_agent(name="sql-query-agent")
def execute_agent_pipeline(user_query: str):
    # Retrieval span — vector search or schema lookup
    with client.span("retrieve_schema", SpanType.RETRIEVAL) as s:
        schema = fetch_schema(user_query)
        s.set_input(user_query)
        s.set_output(schema)

    # LLM span — generate SQL from natural language
    with client.span("llm_sql_gen", SpanType.LLM) as s:
        s.set_model("claude-3-5-sonnet")
        sql = generate_sql(user_query, schema)
        s.set_input(f"Query: {user_query}\\nSchema: {schema}")
        s.set_output(sql)
        s.set_tokens(input=450, output=120)

    # Policy span — safety check
    with client.span("sql_safety_check", SpanType.POLICY) as s:
        is_safe = validate_sql(sql)
        s.set_output("PASS" if is_safe else "BLOCKED")
        if not is_safe:
            s.set_status(SpanStatus.ERROR)
            raise ValueError("SQL query blocked by safety policy")

    # Tool span — execute the query
    with client.span("execute_sql", SpanType.TOOL) as s:
        result = run_query(sql)
        s.set_input(sql)
        s.set_output(str(result))

    return result`;

  const manualExample = `# For batch processing or non-decorator workflows
result = client.send_trace(
    agent_name="batch-processor",
    spans=[
        {
            "name": "process_item",
            "type": "tool",
            "durationMs": 450,
            "status": "ok"
        },
        {
            "name": "llm_classify",
            "type": "llm",
            "durationMs": 800,
            "status": "ok",
            "model": "gpt-4o",
            "inputTokens": 200,
            "outputTokens": 50
        },
    ],
    duration_ms=1250,
    cost_usd=0.004,
    input_tokens=200,
    output_tokens=50,
)
print(result)  # {"success": True, "traceId": "trc_...", "status": "OK"}`;

  const errorHandlingCode = `@client.trace_agent(name="resilient-agent")
def run_with_error_handling(user_input: str):
    try:
        with client.span("risky_tool", SpanType.TOOL) as s:
            result = call_external_api(user_input)
            s.set_output(result)
    except Exception as e:
        # Span auto-marks as ERROR on exception
        # An error span is also auto-added to the trace
        # Agentix will create a SEV2 incident automatically
        raise

    return result`;

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-5xl mx-auto space-y-10">
      <div>
        <span className="font-mono text-xs text-primary uppercase">SDK Reference</span>
        <h1 className="text-3xl font-bold text-text mt-1">Agentix Python SDK</h1>
        <p className="text-textMuted text-base mt-2">
          Full API reference for tracing LLM calls, tool invocations, retrieval steps, and safety policies.
        </p>
      </div>

      {/* Installation */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Installation</h2>
        <CodeBlock code={installCode} language="bash" />
        <p className="text-textMuted text-sm">
          Requires Python 3.8+. Only dependency: <code className="text-primary bg-surface px-1 py-0.5 rounded">requests</code>.
        </p>
      </div>

      {/* Quick Start */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Quick Start</h2>
        <CodeBlock code={quickstartCode} language="python" />
      </div>

      {/* Client Configuration */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Client Configuration</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface text-text">
              <tr>
                <th className="text-left px-4 py-3 border-b border-border">Parameter</th>
                <th className="text-left px-4 py-3 border-b border-border">Default</th>
                <th className="text-left px-4 py-3 border-b border-border">Description</th>
              </tr>
            </thead>
            <tbody className="text-textMuted">
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">api_key</td><td className="px-4 py-2 border-b border-border">—</td><td className="px-4 py-2 border-b border-border">Required. Auth token</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">base_url</td><td className="px-4 py-2 border-b border-border font-mono text-xs">http://localhost:3000</td><td className="px-4 py-2 border-b border-border">Agentix server URL</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">timeout</td><td className="px-4 py-2 border-b border-border">10</td><td className="px-4 py-2 border-b border-border">HTTP timeout (seconds)</td></tr>
              <tr><td className="px-4 py-2 font-mono text-xs">async_submit</td><td className="px-4 py-2">True</td><td className="px-4 py-2">Non-blocking background submission</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* SpanContext Methods */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">SpanContext Methods</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface text-text">
              <tr>
                <th className="text-left px-4 py-3 border-b border-border">Method</th>
                <th className="text-left px-4 py-3 border-b border-border">Description</th>
              </tr>
            </thead>
            <tbody className="text-textMuted">
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">s.set_input(text)</td><td className="px-4 py-2 border-b border-border">Set span input text</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">s.set_output(text)</td><td className="px-4 py-2 border-b border-border">Set span output text</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">s.set_model(name)</td><td className="px-4 py-2 border-b border-border">Set LLM model name</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">s.set_tokens(input, output)</td><td className="px-4 py-2 border-b border-border">Set token counts</td></tr>
              <tr><td className="px-4 py-2 border-b border-border font-mono text-xs">s.set_status(SpanStatus)</td><td className="px-4 py-2 border-b border-border">Override span status</td></tr>
              <tr><td className="px-4 py-2 font-mono text-xs">s.set_error()</td><td className="px-4 py-2">Mark span as errored</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Example */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Full Agent Tracing Example</h2>
        <CodeBlock code={fullExample} language="python" />
      </div>

      {/* Manual Submission */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Manual Trace Submission</h2>
        <p className="text-textMuted text-sm">
          For batch processing or frameworks where decorators are not practical, use <code className="text-primary bg-surface px-1 py-0.5 rounded">send_trace()</code> directly.
        </p>
        <CodeBlock code={manualExample} language="python" />
      </div>

      {/* Error Handling */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Error Handling & Auto-Incidents</h2>
        <p className="text-textMuted text-sm">
          When an exception occurs inside a <code className="text-primary bg-surface px-1 py-0.5 rounded">span()</code> block,
          the span is automatically marked as <code className="text-red-400">ERROR</code>.
          Agentix will create a SEV2 incident and trigger your alert workflows.
        </p>
        <CodeBlock code={errorHandlingCode} language="python" />
      </div>
    </div>
  );
}
