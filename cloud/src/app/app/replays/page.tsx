import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
const Link="a";
import { motion } from "framer-motion";
import { RefreshCw, Plus, X, Play, FileDiff } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { DataTable } from "@/components/data-table";
import { CodeBlock } from "@/components/code-block";
import { ReplayData } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function ReplaysPage() {
  const { data, isLoading, mutate } = useSWR("/api/replays", fetcher);
  const [selectedReplay, setSelectedReplay] = useState<ReplayData | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [inputTraceId, setInputTraceId] = useState("");
  const [diffInput, setDiffInput] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await cloudFetch("/api/replays", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traceId: inputTraceId || "trc_kb_stale_891",
          diffSummary: diffInput || "Custom prompt sandwich patch + tool loop threshold"
        })
      });
      setInputTraceId("");
      setDiffInput("");
      setDialogOpen(false);
      await mutate();
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const columns = [
    {
      header: "Replay ID",
      accessorKey: "id" as const,
      cell: (row: ReplayData) => <span className="font-mono text-xs font-bold text-text">{row.id}</span>
    },
    {
      header: "Source Trace",
      cell: (row: ReplayData) => (
        <Link
          href={`/app/traces/${row.sourceTraceId}`}
          className="font-mono text-xs text-primary font-semibold hover:underline"
        >
          {row.sourceTraceId}
        </Link>
      )
    },
    {
      header: "Status",
      cell: (row: ReplayData) => <StatusBadge status={row.status} />
    },
    {
      header: "Diff Summary",
      cell: (row: ReplayData) => (
        <span className="text-xs text-textMuted max-w-xs truncate block font-mono">
          {row.diffSummary}
        </span>
      )
    },
    {
      header: "Duration",
      cell: (row: ReplayData) => <span className="font-mono text-xs">{row.durationMs}ms</span>
    },
    {
      header: "Created At",
      cell: (row: ReplayData) => (
        <span className="text-xs text-textMuted font-mono">
          {new Date(row.createdAt).toLocaleTimeString()}
        </span>
      )
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 relative"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text tracking-tight">Sandbox Replay Execution</h1>
          <p className="text-sm text-textMuted mt-1">
            Safely reproduce and test candidate agent fixes against real production telemetry.
          </p>
        </div>

        <button
          onClick={() => setDialogOpen(true)}
          className="px-4 py-2.5 bg-accent hover:bg-accent/80 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-accent/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Sandbox Replay
        </button>
      </div>

      {/* Replays Table */}
      <DataTable
        columns={columns}
        data={data?.replays || []}
        loading={isLoading}
        emptyText="No replay runs logged."
        onRowClick={(row) => setSelectedReplay(row)}
      />

      {/* Create Replay Dialog Modal */}
      {dialogOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <h3 className="text-lg font-bold text-text flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-accent" />
                Launch Sandbox Replay
              </h3>
              <button
                onClick={() => setDialogOpen(false)}
                className="p-1 text-textMuted hover:text-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-textMuted uppercase">Target Trace ID</label>
                <input
                  type="text"
                  required
                  value={inputTraceId}
                  onChange={(e) => setInputTraceId(e.target.value)}
                  placeholder="e.g. trc_kb_stale_891"
                  className="w-full h-10 px-3 rounded-xl bg-background border border-border text-sm text-text font-mono focus:outline-none focus:border-accent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-textMuted uppercase">Patch / Diff Notes</label>
                <textarea
                  rows={3}
                  value={diffInput}
                  onChange={(e) => setDiffInput(e.target.value)}
                  placeholder="Describe prompt changes or tool schema updates..."
                  className="w-full p-3 rounded-xl bg-background border border-border text-xs text-text focus:outline-none focus:border-accent"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="px-4 py-2 rounded-xl bg-surfaceHover text-text text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl bg-accent hover:bg-accent/80 text-white text-sm font-medium transition-colors shadow-lg shadow-accent/20 flex items-center gap-2 disabled:opacity-50"
                >
                  <Play className="w-4 h-4" />
                  {creating ? "Launching..." : "Execute Replay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Row Detail Sheet Panel */}
      {selectedReplay && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-surface border-l border-border z-50 p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <FileDiff className="w-5 h-5 text-accent" />
                <h3 className="font-bold text-text text-base">Replay Diff: {selectedReplay.id}</h3>
              </div>
              <button
                onClick={() => setSelectedReplay(null)}
                className="p-1 text-textMuted hover:text-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs bg-background p-3 rounded-xl border border-border">
              <div>
                <span className="text-textMuted">Source Trace:</span>
                <div className="text-primary font-bold">{selectedReplay.sourceTraceId}</div>
              </div>
              <div>
                <span className="text-textMuted">Status:</span>
                <div className="mt-1">
                  <StatusBadge status={selectedReplay.status} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-textMuted uppercase">Diff Summary & Patch Logs</label>
              <CodeBlock code={selectedReplay.diffSummary} language="markdown" />
            </div>
          </div>

          <button
            onClick={() => setSelectedReplay(null)}
            className="w-full py-2.5 bg-surfaceHover border border-border text-text rounded-xl text-sm font-medium hover:bg-surfaceHover/80 transition-colors mt-6"
          >
            Close Panel
          </button>
        </div>
      )}
    </motion.div>
  );
}



