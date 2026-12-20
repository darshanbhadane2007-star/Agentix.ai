import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
const Link="a";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Search,
  Database
} from "lucide-react";
import { KpiCard } from "@/components/kpi-card";
import { SeverityBadge } from "@/components/severity-badge";
import { StatusBadge } from "@/components/status-badge";
import { IncidentData } from "@/lib/store";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function OverviewPage() {
  const { data, error, isLoading, mutate } = useSWR("/api/overview/stats", fetcher, {
    refreshInterval: 5000
  });

  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await cloudFetch("/api/seed", { method: "POST" });
      await mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text tracking-tight">Executive Dashboard</h1>
          <p className="text-sm text-textMuted mt-1">
            Real-time observability metrics for production AI agents.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="px-4 py-2.5 bg-surfaceHover border border-border hover:border-primary/40 text-text rounded-xl text-sm font-medium transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Database className="w-4 h-4 text-primary" />
            {seeding ? "Seeding..." : "Seed Demo Data"}
          </button>

          <Link
            href="/app/traces"
            className="px-4 py-2.5 bg-primary hover:bg-primaryHover text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Explore Traces
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiCard
          icon={<Activity className="w-5 h-5 text-primary" />}
          label="Total Agent Traces"
          value={data?.totalTraces ?? 0}
          change="+12.4%"
          changeType="positive"
          loading={isLoading}
        />
        <KpiCard
          icon={<AlertCircle className="w-5 h-5 text-warning" />}
          label="Active Incidents"
          value={data?.openIncidents ?? 0}
          change="-2"
          changeType="positive"
          loading={isLoading}
        />
        <KpiCard
          icon={<RefreshCw className="w-5 h-5 text-accent" />}
          label="Safe Sandbox Replays"
          value={data?.safeReplays ?? 0}
          change="+8"
          changeType="positive"
          loading={isLoading}
        />
        <KpiCard
          icon={<ShieldCheck className="w-5 h-5 text-success" />}
          label="Security Blocks"
          value={data?.securityBlocks ?? 14}
          change="+3"
          changeType="neutral"
          loading={isLoading}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incidents Over Time */}
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-text">Incidents Over Time</h3>
              <p className="text-xs text-textMuted">Daily detected agent anomalies</p>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-surfaceHover text-textMuted text-xs font-mono">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            {isLoading ? (
              <div className="w-full h-full skeleton rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.incidentsOverTime || []}>
                  <defs>
                    <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#121826",
                      borderColor: "#2a354a",
                      borderRadius: "8px",
                      color: "#f8fafc"
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#ef4444"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorIncidents)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Trace Volume */}
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-text">Trace Execution Volume</h3>
              <p className="text-xs text-textMuted">Total telemetry spans ingested</p>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-surfaceHover text-textMuted text-xs font-mono">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            {isLoading ? (
              <div className="w-full h-full skeleton rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data?.traceVolumeOverTime || []}>
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#121826",
                      borderColor: "#2a354a",
                      borderRadius: "8px",
                      color: "#f8fafc"
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Recent Incidents Table */}
      <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-text">Recent Active Incidents</h3>
            <p className="text-xs text-textMuted">Agent failures requiring investigation</p>
          </div>
          <Link
            href="/app/incidents"
            className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
          >
            View All Incidents
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-textMuted uppercase font-mono">
                <th className="pb-3">Incident ID</th>
                <th className="pb-3">Title</th>
                <th className="pb-3">Severity</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Trace Link</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <tr key={idx}>
                    <td colSpan={6} className="py-3">
                      <div className="h-4 skeleton rounded" />
                    </td>
                  </tr>
                ))
              ) : data?.recentIncidents?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-textMuted text-xs font-mono">
                    No active incidents recorded.
                  </td>
                </tr>
              ) : (
                data?.recentIncidents?.map((inc: IncidentData) => (
                  <tr key={inc.id} className="hover:bg-surfaceHover/40">
                    <td className="py-3.5 font-mono text-xs text-text font-bold">{inc.id}</td>
                    <td className="py-3.5 text-text font-medium">{inc.title}</td>
                    <td className="py-3.5">
                      <SeverityBadge severity={inc.severity} />
                    </td>
                    <td className="py-3.5">
                      <StatusBadge status={inc.status} />
                    </td>
                    <td className="py-3.5 font-mono text-xs text-primary">
                      <Link href={`/app/traces/${inc.traceId}`} className="hover:underline">
                        {inc.traceId}
                      </Link>
                    </td>
                    <td className="py-3.5 text-right">
                      <Link
                        href="/app/incidents"
                        className="px-3 py-1.5 rounded-lg bg-surfaceHover border border-border text-xs text-text hover:border-primary/40 transition-colors"
                      >
                        Investigate
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}



