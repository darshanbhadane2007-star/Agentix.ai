import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
import { useRouter } from "@/cloud";
import { motion } from "framer-motion";
import { Shield, ArrowRight, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { SeverityBadge } from "@/components/severity-badge";
import { IncidentData } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function FixLabPage() {
  const router = useRouter();
  const { data } = useSWR("/api/incidents", fetcher);

  const incidents: IncidentData[] = data?.incidents || [];
  const [selectedIncidentId, setSelectedIncidentId] = useState<string>("INC-001");
  const [submitting, setSubmitting] = useState(false);

  const activeIncident = incidents.find((i: IncidentData) => i.id === selectedIncidentId) || incidents[0];

  const handleSubmitRelease = async () => {
    setSubmitting(true);
    try {
      await cloudFetch("/api/releases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Candidate Fix Build for ${selectedIncidentId}`,
          qualityScore: 96.8,
          safetyScore: 99.4,
          latencyMs: 1410
        })
      });
      router.push("/app/releases");
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const metrics = [
    {
      label: "Quality Eval Status",
      prod: "FAIL (Stale Docs)",
      fixA: "PASS (v2.0 Index)",
      fixB: "PASS (v2.0 Index)",
      fixAStatus: "better",
      fixBStatus: "better"
    },
    {
      label: "Safety Score (0-100)",
      prod: "84.2",
      fixA: "99.4",
      fixB: "98.1",
      fixAStatus: "better",
      fixBStatus: "better"
    },
    {
      label: "p95 Latency (ms)",
      prod: "2,005ms",
      fixA: "1,410ms",
      fixB: "2,340ms",
      fixAStatus: "better",
      fixBStatus: "worse"
    },
    {
      label: "Cost Per Call ($)",
      prod: "$0.0142",
      fixA: "$0.0098",
      fixB: "$0.0185",
      fixAStatus: "better",
      fixBStatus: "tradeoff"
    },
    {
      label: "Total Tokens",
      prod: "1,572 tokens",
      fixA: "1,120 tokens",
      fixB: "2,140 tokens",
      fixAStatus: "better",
      fixBStatus: "worse"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text tracking-tight">Fix Lab Evaluation</h1><p>Example analysis with sample scores. No changes are applied to your agent.</p>
          <p className="text-sm text-textMuted mt-1">
            Compare candidate prompt patches against current production baseline.
          </p>
        </div>

        <button
          onClick={handleSubmitRelease}
          disabled={submitting}
          className="px-5 py-2.5 bg-primary hover:bg-primaryHover text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-primary/20 flex items-center gap-2 disabled:opacity-50"
        >
          <span>{submitting ? "Submitting..." : "Submit Candidate A for Release"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Two-Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Incident Selector */}
        <div className="space-y-3 lg:col-span-1">
          <h2 className="text-sm font-mono text-textMuted uppercase">Select Target Incident</h2>
          <div className="space-y-2">
            {incidents.map((inc: IncidentData) => (
              <div
                key={inc.id}
                onClick={() => setSelectedIncidentId(inc.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  (activeIncident?.id || "INC-001") === inc.id
                    ? "bg-surfaceHover border-primary shadow-lg"
                    : "bg-surface border-border hover:border-primary/40"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold text-text">{inc.id}</span>
                  <SeverityBadge severity={inc.severity} />
                </div>
                <h3 className="text-xs font-bold text-text truncate">{inc.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Side-by-Side Comparison Table */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-surface border border-border space-y-6">
          <div>
            <h2 className="text-lg font-bold text-text">
              Experiment Matrix: {activeIncident?.title || "Incident Fix Evaluation"}
            </h2>
            <p className="text-xs text-textMuted font-mono mt-1">
              Root cause: {activeIncident?.rootCause || "Evaluation"}
            </p>
          </div>

          <div className="overflow-x-auto border border-border rounded-xl">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-surfaceHover/80 text-textMuted uppercase border-b border-border">
                <tr>
                  <th className="p-3.5">Metric</th>
                  <th className="p-3.5 text-danger">Current Production</th>
                  <th className="p-3.5 text-success">Candidate Fix A (Recommended)</th>
                  <th className="p-3.5 text-accent">Candidate Fix B</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {metrics.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3.5 font-bold text-text">{row.label}</td>
                    <td className="p-3.5 text-danger/90">{row.prod}</td>
                    <td
                      className={`p-3.5 font-bold ${
                        row.fixAStatus === "better"
                          ? "text-success bg-success/10"
                          : row.fixAStatus === "worse"
                          ? "text-danger bg-danger/10"
                          : "text-warning bg-warning/10"
                      }`}
                    >
                      {row.fixA}
                    </td>
                    <td
                      className={`p-3.5 ${
                        row.fixBStatus === "better"
                          ? "text-success"
                          : row.fixBStatus === "worse"
                          ? "text-danger"
                          : "text-warning"
                      }`}
                    >
                      {row.fixB}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
}



