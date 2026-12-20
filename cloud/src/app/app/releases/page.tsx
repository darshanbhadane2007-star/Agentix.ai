import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
import { motion } from "framer-motion";
import { ShieldCheck, Check, X, Clock } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { ReleaseData } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function ReleasesPage() {
  const { data, isLoading, mutate } = useSWR("/api/releases", fetcher);
  const [actionId, setActionId] = useState<string | null>(null);

  const releases: ReleaseData[] = data?.releases || [];
  const pendingReleases = releases.filter((r) => r.status === "PENDING");
  const pastReleases = releases.filter((r) => r.status !== "PENDING");

  const handleApprove = async (id: string) => {
    setActionId(id);
    try {
      await cloudFetch(`/api/releases/${id}/approve`, { method: "POST" });
      await mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setActionId(null);
    }
  };

  const handleReject = async (id: string) => {
    setActionId(id);
    try {
      await cloudFetch(`/api/releases/${id}/reject`, { method: "POST" });
      await mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setActionId(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-text tracking-tight">Release Quality Guard</h1>
        <p className="text-sm text-textMuted mt-1">
          Approve or reject deployment candidates based on quality and safety scores.
        </p>
      </div>

      {/* Pending Releases Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text flex items-center gap-2">
          <Clock className="w-5 h-5 text-warning" />
          Pending Release Gate Evaluation
        </h2>

        {isLoading ? (
          <div className="h-40 rounded-2xl skeleton" />
        ) : pendingReleases.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-surface border border-border text-textMuted font-mono text-xs">
            No release candidates awaiting approval.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pendingReleases.map((rel) => (
              <div
                key={rel.id}
                className="p-6 rounded-2xl bg-surface border border-border space-y-4 shadow-xl"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono text-xs font-bold text-text">{rel.id}</span>
                    <h3 className="text-base font-bold text-text mt-0.5">{rel.title}</h3>
                  </div>
                  <StatusBadge status={rel.status} />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-textMuted">Quality Eval Score</span>
                      <span className="text-success font-bold">{rel.qualityScore}%</span>
                    </div>
                    <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-success rounded-full"
                        style={{ width: `${rel.qualityScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-textMuted">Safety Guardrail Score</span>
                      <span className="text-accent font-bold">{rel.safetyScore}%</span>
                    </div>
                    <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${rel.safetyScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="font-mono text-xs text-textMuted">
                    Latency: <strong className="text-text">{rel.latencyMs}ms</strong>
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleReject(rel.id)}
                      disabled={actionId === rel.id}
                      className="px-4 py-2 bg-danger/15 hover:bg-danger text-danger hover:text-white border border-danger/30 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <X className="w-3.5 h-3.5" />
                      Reject
                    </button>

                    <button
                      onClick={() => handleApprove(rel.id)}
                      disabled={actionId === rel.id}
                      className="px-4 py-2 bg-success hover:bg-success/80 text-white rounded-xl text-xs font-semibold transition-colors shadow-lg shadow-success/20 flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Approve Release
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Releases Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">Release Deployment History</h2>
        <div className="overflow-x-auto border border-border rounded-2xl bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-surfaceHover/50 text-textMuted font-mono text-xs uppercase">
              <tr>
                <th className="p-4">Release ID</th>
                <th className="p-4">Title</th>
                <th className="p-4">Status</th>
                <th className="p-4">Quality Score</th>
                <th className="p-4">Safety Score</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 font-mono text-xs">
              {pastReleases.map((rel) => (
                <tr key={rel.id} className="hover:bg-surfaceHover/40">
                  <td className="p-4 font-bold text-text">{rel.id}</td>
                  <td className="p-4 font-sans font-medium text-text">{rel.title}</td>
                  <td className="p-4">
                    <StatusBadge status={rel.status} />
                  </td>
                  <td className="p-4 text-success font-bold">{rel.qualityScore}%</td>
                  <td className="p-4 text-accent font-bold">{rel.safetyScore}%</td>
                  <td className="p-4 text-textMuted">{new Date(rel.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}



