"use client";
import React from "react";
import { CodeBlock } from "@/components/code-block";

export default function PythonSDKDocsPage() {
  const fullExample = `import os
from Agentrix import Agentrix, SpanType

# 1. Initialize Client
client = Agentrix(
    api_key=os.getenv("Agentrix_API_KEY"),
    environment="production"
)

# 2. Trace Agent Execution
@client.trace_agent(name="sql-query-agent")
def execute_agent_pipeline(user_query: str):
    with client.span("retrieve_schema", span_type=SpanType.RETRIEVAL) as span:
        schema = fetch_schema(user_query)
        span.set_output(schema)
    
    with client.span("llm_sql_gen", span_type=SpanType.LLM) as span:
        sql = generate_sql(user_query, schema)
        span.set_metadata(model="claude-3-5-sonnet", tokens=450)
    
    return sql`;

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-5xl mx-auto space-y-8">
      <div>
        <span className="font-mono text-xs text-primary uppercase">SDK Reference</span>
        <h1 className="text-3xl font-bold text-text mt-1">Agentrix Python SDK Guide</h1>
        <p className="text-textMuted text-base mt-2">
          Comprehensive API specifications for tracing LLMs, tools, vector retrieval, and safety policies.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-text">Installation</h2>
        <CodeBlock code="pip install agentrix" language="bash" />
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-text">Full Agent Tracing Example</h2>
        <CodeBlock code={fullExample} language="python" />
      </div>
    </div>
  );
}


