import useSWR from 'swr';import {cloudFetch} from '@/cloud';
"use client";
import React from "react";
import { motion } from "framer-motion";
import { AuditLogData } from "@/lib/store";
import { DataTable } from "@/components/data-table";

export default function AuditLogPage() {
  const {data:initialAuditLogs=[]}=useSWR("/api/audit",url=>cloudFetch(url).then(r=>r.json()));
  const columns = [
    {
      header: "Timestamp",
      cell: (row: AuditLogData) => (
        <span className="font-mono text-xs text-textMuted">
          {new Date(row.timestamp).toLocaleString()}
        </span>
      )
    },
    {
      header: "User Email",
      cell: (row: AuditLogData) => <span className="font-mono text-xs font-bold text-text">{row.userEmail}</span>
    },
    {
      header: "Action Performed",
      cell: (row: AuditLogData) => <span className="text-xs text-text font-medium">{row.action}</span>
    },
    {
      header: "Resource ID",
      cell: (row: AuditLogData) => <span className="font-mono text-xs text-primary font-semibold">{row.resourceId}</span>
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold text-text tracking-tight">System Audit Log</h1>
        <p className="text-sm text-textMuted mt-1">
          Chronological audit trail of user actions, approvals, and system state changes.
        </p>
      </div>

      <DataTable columns={columns} data={initialAuditLogs} />
    </motion.div>
  );
}



