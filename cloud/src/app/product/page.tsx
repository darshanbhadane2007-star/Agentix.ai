"use client";
import React from "react";
import { CodeBlock } from "@/components/code-block";
import { Search, AlertTriangle, RefreshCw, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function ProductPage() {
  const modules = [
    {
      icon: <Search className="w-6 h-6 text-primary" />,
      title: "1. Real-time Telemetry & Span Waterfall",
      description: "Capture exact timing, token costs, model responses, and RAG retrieval chunks without added latency.",
      code: `import { Agentix } from "agentrix";

const lb = new Agentix({ apiKey: process.env.Agentix_API_KEY });
const tracer = lb.tracer("customer-support-agent");

await tracer.trace("handle_user_query", async (span) => {
  const docs = await span.retrieval("vector_db_search", { query: "UFw settings" });
  const response = await span.llm("gpt-4o", { prompt: query, context: docs });
  return response;
});`
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-warning" />,
      title: "2. Root-Cause AI Diagnostics Engine",
      description: "Automated failure classification categorizing prompt injections, stale citations, and rogue tool loops.",
      code: `// Agentix Automated Diagnostic Report
{
  "incident_id": "INC-001",
  "category": "STALE_VECTOR_INDEX",
  "root_cause": "Vector search returned v1.2 docs instead of v2.0 endpoint",
  "suggested_fix": "Refresh vector collection index 'kb_docs_prod_v2'",
  "confidence_score": 0.98
}`
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-accent" />,
      title: "3. 1-Click Deterministic Sandbox Replay",
      description: "Re-run isolated agent traces locally or in cloud sandboxes with state overrides.",
      code: `$ Agentix replay trc_kb_stale_891 \\
  --override-system-prompt="./prompts/v2_patch.txt" \\
  --mock-retrieval="./fixtures/v2_docs.json"

[+] Sandbox Replay Complete
[+] Previous Status: INCIDENT (FAILED)
[+] New Status: SUCCESS (PASSED)`
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-success" />,
      title: "4. Failure-to-Test Generator",
      description: "Automatically turn verified replay fixes into permanent CI/CD regression assertions.",
      code: `@pytest.mark.Agentix
def font_test_stale_citation():
    test_case = Agentix.load_regression_case("INC-001")
    output = agent.run(test_case.input)
    assert "deprecated" not in output
    assert test_case.verify_citation(output)`
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "5. Release Quality & Safety Gate",
      description: "Set strict thresholds for quality scores, latency limits, and safety metrics before production deployment.",
      code: `# Agentix-release.yml
release_gate:
  min_quality_score: 90.0
  min_safety_score: 98.5
  max_p95_latency_ms: 2500
  block_on_sev1: true`
    },
    {
      icon: <Zap className="w-6 h-6 text-warning" />,
      title: "6. Security & PII Redaction Guardrail",
      description: "On-edge PII masking and prompt injection detection before requests touch central LLM providers.",
      code: `lb.guardrail({
  mask_pii: ["SSN", "CREDIT_CARD", "API_KEYS"],
  reject_jailbreak_patterns: true
});`
    }
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
          Agentix workflow examples
        </h1><p>Illustrative pseudocode. For working HTTP requests see the developer guide.</p>
        <p className="text-textMuted text-lg">
          An end-to-end reliability platform designed specifically for non-deterministic AI agent architectures.
        </p>
      </div>

      <div className="space-y-16">
        {modules.map((mod, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-surface border border-border p-8 rounded-3xl"
          >
            <div>
              <div className="p-3 rounded-xl bg-surfaceHover border border-border w-fit mb-4">
                {mod.icon}
              </div>
              <h2 className="text-2xl font-bold text-text mb-3">{mod.title}</h2>
              <p className="text-textMuted text-base mb-6">{mod.description}</p>
            </div>
            <div>
              <CodeBlock code={mod.code} language="typescript" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


