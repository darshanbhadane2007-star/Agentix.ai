import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
const Link="a";
import { useRouter } from "@/cloud";
import { motion } from "framer-motion";
import { AlertCircle, ShieldCheck, RefreshCw, Filter, ExternalLink } from "lucide-react";
import { SeverityBadge } from "@/components/severity-badge";
import { StatusBadge } from "@/components/status-badge";
import { EmptyState } from "@/components/empty-state";
import { IncidentData } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function IncidentsPage() {
  const router = useRouter();
  const [severity, setSeverity] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [simulating, setSimulating] = useState(false);

  const { data, isLoading, mutate } = useSWR(
    `/api/incidents?severity=${severity}&status=${status}`,
    fetcher
  );

  const handleSimulate = async () => {
    setSimulating(true);
    try {
      await cloudFetch("/api/seed", { method: "POST" });
      await mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setSimulating(false);
    }
  };

  const handleCreateReplay = async (incidentId: string) => {
    try {
      await cloudFetch(`/api/incidents/${incidentId}/replay`, { method: "POST" });
      router.push("/app/replays");
    } catch (e) {
      console.error(e);
    }
  };

  const incidents = data?.incidents || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text tracking-tight">Agent Incidents</h1>
          <p className="text-sm text-textMuted mt-1">
            Production failures, prompt leaks, and execution turn exceptions.
          </p>
        </div>

        <button
          onClick={handleSimulate}
          disabled={simulating}
          className="px-4 py-2 bg-primary hover:bg-primaryHover text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4" />
          {simulating ? "Simulating..." : "Simulate Incident"}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface border border-border">
        <div className="flex items-center gap-2 text-xs font-mono text-textMuted">
          <Filter className="w-3.5 h-3.5" />
          <span>Filters:</span>
        </div>

        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="h-9 px-3 rounded-xl bg-background border border-border text-xs text-text font-mono focus:outline-none focus:border-primary"
        >
          <option value="ALL">All Severities</option>
          <option value="SEV1">SEV1</option>
          <option value="SEV2">SEV2</option>
          <option value="SEV3">SEV3</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-9 px-3 rounded-xl bg-background border border-border text-xs text-text font-mono focus:outline-none focus:border-primary"
        >
          <option value="ALL">All Statuses</option>
          <option value="OPEN">OPEN</option>
          <option value="INVESTIGATING">INVESTIGATING</option>
          <option value="RESOLVED">RESOLVED</option>
        </select>
      </div>

      {/* Cards List or Empty State */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-48 rounded-2xl skeleton" />
          ))}
        </div>
      ) : incidents.length === 0 ? (
        <EmptyState
          icon={<ShieldCheck className="w-10 h-10 text-success" />}
          title="No Active Incidents"
          description="All production agents are operating cleanly within policy parameters."
          action={handleSimulate}
          actionLabel="Simulate Incident"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {incidents.map((inc: IncidentData) => (
            <div
              key={inc.id}
              className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/40 transition-all flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-text">{inc.id}</span>
                    <SeverityBadge severity={inc.severity} />
                  </div>
                  <StatusBadge status={inc.status} />
                </div>

                <h3 className="text-base font-bold text-text">{inc.title}</h3>

                <div className="flex items-center gap-2 text-xs font-mono text-textMuted">
                  <span>Source Trace:</span>
                  <Link
                    href={`/app/traces/${inc.traceId}`}
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    {inc.traceId}
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <p className="text-xs text-textMuted leading-relaxed line-clamp-2 bg-background p-3 rounded-xl border border-border">
                  {inc.rootCause}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/80">
                <span className="text-[11px] font-mono text-textMuted">
                  {new Date(inc.createdAt).toLocaleString()}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCreateReplay(inc.id)}
                    className="px-3 py-1.5 rounded-lg bg-accent/15 border border-accent/30 text-accent hover:bg-accent hover:text-white text-xs font-medium transition-colors flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Replay
                  </button>

                  <Link
                    href={`/app/traces/${inc.traceId}`}
                    className="px-3 py-1.5 rounded-lg bg-surfaceHover border border-border text-text hover:border-primary/40 text-xs font-medium transition-colors"
                  >
                    Investigate
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}



