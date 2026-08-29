"use client";
import React from "react";
import { SeverityBadge } from "@/components/severity-badge";
import { BookOpen, CheckSquare, AlertCircle, ShieldAlert } from "lucide-react";

export default function PlaybookPage() {
  const sevMatrix = [
    {
      sev: "SEV1",
      impact: "Critical System Compromise / Data Leak",
      description: "Prompt injection leaking system prompt, rogue infinite tool execution loop draining API budget, or PII exfiltration.",
      sla: "< 15 minutes",
      response: "Immediate automated kill-switch, roll back agent prompt version, trigger emergency sandbox replay."
    },
    {
      sev: "SEV2",
      impact: "Degraded Agent Response Quality",
      description: "Stale vector index citation, hallucinated tool arguments, or soft guardrail bypass attempt.",
      sla: "< 2 hours",
      response: "Isolate trace ID, run sandbox replay with candidate prompt fix, generate regression test case."
    },
    {
      sev: "SEV3",
      impact: "Minor Performance Anomaly",
      description: "High latency span (> 5.0s), high token usage, or non-critical formatting warning.",
      sla: "< 24 hours",
      response: "Log warning metric, queue for weekly prompt optimization review."
    }
  ];

  const checklist = [
    "Identify trace ID from production incident log",
    "Inspect span waterfall timeline to locate failed turn",
    "Verify whether error originated from LLM, tool, retrieval, or policy layer",
    "Trigger 1-click sandbox replay with proposed candidate fix",
    "Add verified failure case to automated regression suite",
    "Submit patch to Release Guard for quality gate evaluation"
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-6xl mx-auto space-y-12">
      <div>
        <div className="flex items-center gap-2 text-primary font-mono text-sm mb-2">
          <BookOpen className="w-4 h-4" />
          INCIDENT RESPONSE PLAYBOOK
        </div>
        <h1 className="text-4xl font-bold text-text mb-4">
          Production AI Agent Debugging & Severity Playbook
        </h1>
        <p className="text-textMuted text-base max-w-2xl">
          Standard operational procedures for triaging, isolating, and validating fixes for autonomous agent failures.
        </p>
      </div>

      {/* SEV Matrix Table */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-text">1. Failure Severity Matrix</h2>
        <div className="overflow-x-auto border border-border rounded-2xl bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-surfaceHover/50 text-textMuted font-mono text-xs uppercase">
              <tr>
                <th className="p-4">Severity</th>
                <th className="p-4">Impact</th>
                <th className="p-4">Description</th>
                <th className="p-4">Target SLA</th>
                <th className="p-4">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {sevMatrix.map((item, idx) => (
                <tr key={idx} className="hover:bg-surfaceHover/40">
                  <td className="p-4">
                    <SeverityBadge severity={item.sev} />
                  </td>
                  <td className="p-4 font-semibold text-text">{item.impact}</td>
                  <td className="p-4 text-textMuted text-xs max-w-xs">{item.description}</td>
                  <td className="p-4 font-mono text-xs text-text">{item.sla}</td>
                  <td className="p-4 text-xs text-textMuted">{item.response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-text">2. Triage & Investigation Checklist</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {checklist.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-surface border border-border flex items-start gap-3 text-sm text-text"
            >
              <CheckSquare className="w-5 h-5 text-success shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


