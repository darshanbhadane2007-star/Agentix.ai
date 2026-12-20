import {cloudFetch} from '@/cloud';
"use client";
import React, { useState, useEffect } from "react";
import useSWR from "swr";
const Link="a";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { DataTable } from "@/components/data-table";
import { TraceData } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function TracesPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("ALL");
  const [agentName, setAgentName] = useState("ALL");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(handler);
  }, [search]);

  const queryUrl = `/api/traces?page=${page}&limit=10&status=${status}&agentName=${encodeURIComponent(agentName)}&search=${encodeURIComponent(
    debouncedSearch
  )}`;

  const { data, isLoading, error, mutate } = useSWR(queryUrl, fetcher);

  const columns = [
    {
      header: "Trace ID",
      cell: (row: TraceData) => (
        <Link
          href={`/app/traces/${row.id}`}
          className="font-mono text-xs text-primary font-semibold hover:underline"
        >
          {row.id}
        </Link>
      )
    },
    {
      header: "Agent Name",
      accessorKey: "agentName" as const,
      cell: (row: TraceData) => <span className="font-mono text-xs text-text">{row.agentName}</span>
    },
    {
      header: "Status",
      cell: (row: TraceData) => <StatusBadge status={row.status} />
    },
    {
      header: "Duration",
      cell: (row: TraceData) => <span className="font-mono text-xs">{row.durationMs}ms</span>
    },
    {
      header: "Cost (USD)",
      cell: (row: TraceData) => <span className="font-mono text-xs">${row.costUsd.toFixed(4)}</span>
    },
    {
      header: "Tokens (In/Out)",
      cell: (row: TraceData) => (
        <span className="font-mono text-xs text-textMuted">
          {row.inputTokens} / {row.outputTokens}
        </span>
      )
    },
    {
      header: "Created At",
      cell: (row: TraceData) => (
        <span className="text-xs text-textMuted font-mono">
          {new Date(row.createdAt).toLocaleTimeString()}
        </span>
      )
    }
  ];

  const totalPages = Math.max(Math.ceil((data?.total || 0) / 10), 1);

  if (error) return <p role="alert">Could not load traces. <button className="underline" onClick={()=>mutate()}>Try again</button></p>
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-text tracking-tight">Agent Execution Traces</h1>
        <p className="text-sm text-textMuted mt-1">
          Search and inspect detailed span telemetry across production agents.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-surface border border-border">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
          <input aria-label="Search traces"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trace ID or span name..."
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-background border border-border text-sm text-text placeholder:text-textMuted/50 focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-xs font-mono text-textMuted">
            <Filter className="w-3.5 h-3.5" />
            <span>Status:</span>
          </div>

          <select
            aria-label="Filter by status" value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="h-10 px-3 rounded-xl bg-background border border-border text-xs text-text font-mono focus:outline-none focus:border-primary"
          >
            <option value="ALL">All Statuses</option>
            <option value="OK">OK</option>
            <option value="INCIDENT">INCIDENT</option>
            <option value="WARNING">WARNING</option>
          </select>

          <select
            aria-label="Filter by agent" value={agentName}
            onChange={(e) => {
              setAgentName(e.target.value);
              setPage(1);
            }}
            className="h-10 px-3 rounded-xl bg-background border border-border text-xs text-text font-mono focus:outline-none focus:border-primary"
          >
            <option value="ALL">All Agents</option>
            {data?.agents?.map((name:string)=><option key={name} value={name}>{name}</option>)}
          </select>
        </div>
      </div>

      {/* Traces Table */}
      <DataTable
        columns={columns}
        data={data?.traces || []}
        loading={isLoading}
        emptyText="No execution traces match filter criteria."
      />

      {/* Pagination */}
      <div className="flex items-center justify-between px-2 text-xs font-mono text-textMuted">
        <div>
          Page {page} of {totalPages} ({data?.total || 0} total traces)
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="p-2 rounded-lg bg-surface border border-border text-text disabled:opacity-40 hover:bg-surfaceHover transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page >= totalPages}
            className="p-2 rounded-lg bg-surface border border-border text-text disabled:opacity-40 hover:bg-surfaceHover transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}



