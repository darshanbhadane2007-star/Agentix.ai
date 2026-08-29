"use client";
import React, { useState, useEffect } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Search, AlertTriangle, RefreshCw } from "lucide-react";
import { SpanTimeline } from "@/components/span-timeline";
import { CodeBlock } from "@/components/code-block";

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [logOutput, setLogOutput] = useState("");

  // Typewriter effect on step 1
  useEffect(() => {
    if (currentStep === 1) {
      const sampleLogs = [
        "[INFO] Initializing agent: 'customer-support-agent'...",
        "[TRACE] Span 1: KnowledgeBase.search -> 120ms (Status: OK)",
        "[TRACE] Span 2: gpt-4o -> 1840ms (Status: ERROR)",
        "[WARNING] Policy check failed: Stale Citation Detected in turn #2!",
        "[INCIDENT] Automatic Incident Logged: INC-001"
      ];
      setLogOutput("");
      let logIdx = 0;
      const interval = setInterval(() => {
        if (logIdx < sampleLogs.length) {
          setLogOutput((prev) => prev + (prev ? "\n" : "") + sampleLogs[logIdx]);
          logIdx++;
        } else {
          clearInterval(interval);
        }
      }, 500);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  // Trigger confetti on step 4
  useEffect(() => {
    if (currentStep === 4) {
      import("canvas-confetti").then((confettiModule) => {
        const confettiFn = confettiModule.default || confettiModule;
        confettiFn({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      });
    }
  }, [currentStep]);

  const sampleSpans = [
    { id: "s1", type: "retrieval" as const, name: "KnowledgeBase.search", durationMs: 120, status: "ok" as const },
    { id: "s2", type: "llm" as const, name: "gpt-4o", durationMs: 1840, status: "error" as const },
    { id: "s3", type: "policy" as const, name: "GuardrailCheck", durationMs: 45, status: "warning" as const }
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text mb-4">
          Interactive Platform Demo
        </h1>
        <p className="text-textMuted text-base max-w-xl mx-auto">
          Experience how Agentrix detects, diagnoses, replays, and validates agent failures in real-time.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12 bg-surface border border-border p-4 rounded-2xl">
        <div className="flex justify-between text-xs font-mono text-textMuted mb-2">
          <span>STEP {currentStep} OF 4</span>
          <span>
            {currentStep === 1 && "1. Detect Anomaly"}
            {currentStep === 2 && "2. Diagnose Root Cause"}
            {currentStep === 3 && "3. Replay Sandbox"}
            {currentStep === 4 && "4. Validate & Pass"}
          </span>
        </div>
        <div className="h-2 w-full bg-background rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 rounded-full"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Interactive Step Content */}
      <div className="bg-surface border border-border rounded-3xl p-8 mb-8 shadow-2xl min-h-[380px] flex flex-col justify-between">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-danger/10 text-danger border border-danger/20">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text">1. Production Anomaly Detected</h3>
                <p className="text-xs text-textMuted">Live agent stream trace analysis</p>
              </div>
            </div>
            <CodeBlock code={logOutput || "Streaming trace logs..."} language="bash" />
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-warning/10 text-warning border border-warning/20">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text">2. Automated AI Root-Cause Diagnosis</h3>
                <p className="text-xs text-textMuted">Root-cause analysis pinpointed vector index version mismatch</p>
              </div>
            </div>
            <SpanTimeline spans={sampleSpans} totalDuration={2005} />
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/20 text-xs text-warning font-mono">
              [Diagnosis]: Agent retrieved legacy v1.2 configuration docs containing deprecated API endpoints.
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-accent/10 text-accent border border-accent/20">
                <RefreshCw className="w-6 h-6 animate-spin" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text">3. Replaying in Sandbox with Patch</h3>
                <p className="text-xs text-textMuted">Rerunning trace with updated v2.0 knowledge vector index</p>
              </div>
            </div>
            <CodeBlock
              code={`$ Agentrix replay trc_kb_stale_891 --patch-index=v2.0
[+] Replaying 3 execution spans...
[+] KnowledgeBase.search -> 110ms (Status: OK)
[+] gpt-4o -> 1650ms (Status: OK)
[+] Response verified: 100% correct v2.0 API endpoint output`}
              language="bash"
            />
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 rounded-full bg-success/20 text-success border border-success/30 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-text">Fix Verified & Added to Regression Test Suite!</h3>
            <p className="text-sm text-textMuted max-w-md mx-auto">
              Incident INC-001 resolved. Regression test case <strong>test_001</strong> generated and verified passing.
            </p>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="flex justify-between items-center pt-6 border-t border-border mt-8">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 bg-background border border-border text-text rounded-lg text-sm disabled:opacity-40 flex items-center gap-2 hover:bg-surfaceHover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Step
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((prev) => Math.min(prev + 1, 4))}
              className="px-5 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setCurrentStep(1)}
              className="px-5 py-2 bg-success hover:bg-success/80 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
            >
              Restart Demo Walkthrough
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


