"use client";
import React, { useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { Terminal, FileCode, Cpu, BookOpen } from "lucide-react";

export default function DevelopersPage() {
  const [activeTab, setActiveTab] = useState<"python" | "node">("python");

  const pythonCode = `import os
from Agentrix import Agentrix

lb = Agentrix(api_key=os.getenv("Agentrix_API_KEY"))

@lb.trace_agent(name="customer-support-agent")
def handle_customer_request(user_input: str):
    # Automatic tracing of LLM and tool calls
    response = agent.run(user_input)
    return response`;

  const nodeCode = `import { Agentrix } from 'agentrix';

const lb = new Agentrix({ apiKey: process.env.Agentrix_API_KEY });

const tracer = lb.tracer('customer-support-agent');

async function handleCustomerRequest(userInput) {
  return await tracer.trace('handle_request', async (span) => {
    const result = await agent.run(userInput);
    return result;
  });
}`;

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 space-y-2 text-sm font-mono text-textMuted border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-6 shrink-0">
        <div className="font-bold text-text mb-4 text-base font-sans">Developer Docs</div>
        <a href="#quickstart" className="block px-3 py-2 rounded-lg bg-surfaceHover text-primary font-medium">Quickstart Guide</a>
        <a href="#python-sdk" className="block px-3 py-2 rounded-lg hover:text-text">Python SDK</a>
        <a href="#node-sdk" className="block px-3 py-2 rounded-lg hover:text-text">Node.js SDK</a>
        <a href="#langchain" className="block px-3 py-2 rounded-lg hover:text-text">LangChain Integration</a>
        <a href="#llamaindex" className="block px-3 py-2 rounded-lg hover:text-text">LlamaIndex Integration</a>
        <a href="#rest-api" className="block px-3 py-2 rounded-lg hover:text-text">REST Ingestion API</a>
      </aside>

      {/* Main Documentation Area */}
      <main className="flex-1 space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">SDK Integration & Telemetry</h1>
          <p className="text-textMuted text-base">
            Integrate Agentrix telemetry into your agent framework in under 2 minutes.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-4 border-b border-border pb-4">
          <button
            onClick={() => setActiveTab("python")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "python" ? "bg-primary text-white" : "bg-surface text-textMuted hover:text-text"
            }`}
          >
            Python SDK
          </button>
          <button
            onClick={() => setActiveTab("node")}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "node" ? "bg-primary text-white" : "bg-surface text-textMuted hover:text-text"
            }`}
          >
            Node.js / TypeScript
          </button>
        </div>

        <div>
          <h2 className="text-xl font-bold text-text mb-3">1. Installation</h2>
          <CodeBlock
            code={activeTab === "python" ? "pip install agentrix" : "npm install agentrix"}
            language="bash"
          />
        </div>

        <div>
          <h2 className="text-xl font-bold text-text mb-3">2. Initialization & Agent Decorator</h2>
          <CodeBlock
            code={activeTab === "python" ? pythonCode : nodeCode}
            language={activeTab === "python" ? "python" : "typescript"}
          />
        </div>
      </main>
    </div>
  );
}


