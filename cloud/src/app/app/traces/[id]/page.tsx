import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
const Link="a";
import { useRouter } from "@/cloud";
import { motion } from "framer-motion";
import { ArrowLeft, RefreshCw, X, AlertTriangle, Code, Layers } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { SeverityBadge } from "@/components/severity-badge";
import { SpanTimeline } from "@/components/span-timeline";
import { CodeBlock } from "@/components/code-block";
import { Span } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function TraceDetailPage({ params }: { params: { id: string } }) {
  const traceId = params.id;
  const router = useRouter();
  const { data, isLoading } = useSWR(`/api/traces/${traceId}`, fetcher);

  const [selectedSpan, setSelectedSpan] = useState<Span | null>(null);
  const [activeTab, setActiveTab] = useState<"waterfall" | "json" | "incident">("waterfall");
  const [creatingReplay, setCreatingReplay] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="w-48 h-8 rounded skeleton" />
        <div className="h-32 rounded-2xl skeleton" />
        <div className="h-96 rounded-2xl skeleton" />
      </div>
    );
  }

  const trace = data?.trace;
  const incident = data?.incident;

  if (!trace) {
    return (
      <div className="p-12 text-center rounded-2xl bg-surface border border-border">
        <h2 className="text-xl font-bold text-text mb-2">Trace Not Found</h2>
        <p className="text-sm text-textMuted mb-6">Trace ID {traceId} does not exist in telemetry storage.</p>
        <Link href="/app/traces" className="px-4 py-2 bg-primary text-white rounded-lg text-sm">
          Return to Traces List
        </Link>
      </div>
    );
  }

  const handleCreateReplay = async () => {
    if (!incident) return;
    setCreatingReplay(true);
    try {
      await cloudFetch(`/api/incidents/${incident.id}/replay`, { method: "POST" });
      router.push("/app/replays");
    } catch (e) {
      console.error(e);
    } finally {
      setCreatingReplay(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 relative"
    >
      {/* Back Link */}
      <Link
        href="/app/traces"
        className="inline-flex items-center gap-2 text-xs font-mono text-textMuted hover:text-text transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Traces
      </Link>

      {/* Header Info Banner */}
      <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xl font-bold text-text">{trace.id}</span>
              <StatusBadge status={trace.status} />
            </div>
            <p className="text-xs text-textMuted font-mono mt-1">
              Agent: <span className="text-text font-semibold">{trace.agentName}</span>
            </p>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs text-textMuted">
            <div>
              <div className="text-[10px] uppercase">Duration</div>
              <div className="text-sm font-bold text-text">{trace.durationMs}ms</div>
            </div>
            <div>
              <div className="text-[10px] uppercase">Est. Cost</div>
              <div className="text-sm font-bold text-text">${trace.costUsd.toFixed(4)}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase">Tokens</div>
              <div className="text-sm font-bold text-text">
                {trace.inputTokens} / {trace.outputTokens}
              </div>
            </div>
          </div>
        </div>

        {/* Incident Alert Callout */}
        {incident && (
          <div className="p-4 rounded-xl bg-danger/10 border border-danger/30 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-text text-sm">{incident.title}</span>
                  <SeverityBadge severity={incident.severity} />
                </div>
                <p className="text-xs text-textMuted mt-1">{incident.rootCause}</p>
              </div>
            </div>

            <button
              onClick={handleCreateReplay}
              disabled={creatingReplay}
              className="px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-xs font-semibold shrink-0 transition-colors flex items-center gap-1.5 shadow-lg shadow-accent/20"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${creatingReplay ? "animate-spin" : ""}`} />
              {creatingReplay ? "Launching..." : "Create Replay"}
            </button>
          </div>
        )}
      </div>

      {/* Tabs selector */}
      <div className="flex items-center gap-2 border-b border-border pb-3 text-sm font-medium">
        <button
          onClick={() => setActiveTab("waterfall")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
            activeTab === "waterfall" ? "bg-primary text-white" : "text-textMuted hover:text-text"
          }`}
        >
          <Layers className="w-4 h-4" />
          Span Waterfall
        </button>

        <button
          onClick={() => setActiveTab("json")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
            activeTab === "json" ? "bg-primary text-white" : "text-textMuted hover:text-text"
          }`}
        >
          <Code className="w-4 h-4" />
          Raw JSON Payload
        </button>

        {incident && (
          <button
            onClick={() => setActiveTab("incident")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
              activeTab === "incident" ? "bg-warning text-black" : "text-textMuted hover:text-text"
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            Incident Diagnostics
          </button>
        )}
      </div>

      {/* Tab Panels */}
      {activeTab === "waterfall" && (
        <SpanTimeline
          spans={trace.spans || []}
          totalDuration={trace.durationMs}
          onSelectSpan={(span) => setSelectedSpan(span)}
        />
      )}

      {activeTab === "json" && (
        <CodeBlock code={JSON.stringify(trace, null, 2)} language="json" />
      )}

      {activeTab === "incident" && incident && (
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-text">Root Cause Analysis Report</h3>
            <SeverityBadge severity={incident.severity} />
          </div>
          <p className="text-sm text-textMuted leading-relaxed">{incident.rootCause}</p>
          <div className="p-4 rounded-xl bg-background border border-border font-mono text-xs space-y-2">
            <div>Incident ID: {incident.id}</div>
            <div>Status: {incident.status}</div>
            <div>Logged: {new Date(incident.createdAt).toLocaleString()}</div>
          </div>
        </div>
      )}

      {/* Span Details Sheet Overlay */}
      {selectedSpan && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-surface border-l border-border z-50 p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-mono font-bold uppercase">
                  {selectedSpan.type}
                </span>
                <h3 className="font-bold text-text text-base">{selectedSpan.name}</h3>
              </div>
              <button
                onClick={() => setSelectedSpan(null)}
                className="p-1 text-textMuted hover:text-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs bg-background p-3 rounded-xl border border-border">
              <div>
                <span className="text-textMuted">Duration:</span>
                <div className="text-text font-bold">{selectedSpan.durationMs}ms</div>
              </div>
              <div>
                <span className="text-textMuted">Status:</span>
                <div className="text-text font-bold uppercase">{selectedSpan.status}</div>
              </div>
              {selectedSpan.model && (
                <div>
                  <span className="text-textMuted">Model:</span>
                  <div className="text-text font-bold">{selectedSpan.model}</div>
                </div>
              )}
            </div>

            {selectedSpan.input && (
              <div className="space-y-2">
                <label className="text-xs font-mono text-textMuted uppercase">Input Payload</label>
                <CodeBlock code={selectedSpan.input} language="json" />
              </div>
            )}

            {selectedSpan.output && (
              <div className="space-y-2">
                <label className="text-xs font-mono text-textMuted uppercase">Output Response</label>
                <CodeBlock code={selectedSpan.output} language="json" />
              </div>
            )}
          </div>

          <button
            onClick={() => setSelectedSpan(null)}
            className="w-full py-2.5 bg-surfaceHover border border-border text-text rounded-xl text-sm font-medium hover:bg-surfaceHover/80 transition-colors mt-6"
          >
            Close Panel
          </button>
        </div>
      )}
    </motion.div>
  );
}

