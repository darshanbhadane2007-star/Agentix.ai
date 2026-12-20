import {cloudFetch} from '@/cloud';
"use client";
import React, { useState } from "react";
import useSWR from "swr";
import { motion } from "framer-motion";
import { CheckSquare, XCircle, RefreshCw, Play, ShieldCheck } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { RegressionTestItem } from "@/lib/store";

const fetcher = (url: string) => cloudFetch(url).then((res) => res.json());

export default function RegressionCasesPage() {
  const { data, isLoading, mutate } = useSWR("/api/regression-tests", fetcher);
  const [running, setRunning] = useState(false);

  const tests: RegressionTestItem[] = data?.regressionTests || [];
  const passingCount = tests.filter((t) => t.status === "PASSING").length;
  const totalCount = tests.length || 1;
  const passPercentage = Math.round((passingCount / totalCount) * 100);

  const handleRunAll = async () => {
    setRunning(true);
    try {
      await cloudFetch("/api/regression-tests", { method: "POST" });
      await mutate();
    } catch (e) {
      console.error(e);
    } finally {
      setRunning(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text tracking-tight">Automated Regression Suite</h1>
          <p className="text-sm text-textMuted mt-1">
            Validate candidate system prompts against historical agent failure cases.
          </p>
        </div>

        <button
          onClick={handleRunAll}
          disabled={running}
          className="px-4 py-2.5 bg-success hover:bg-success/80 text-white rounded-xl text-sm font-medium transition-colors shadow-lg shadow-success/20 flex items-center gap-2 disabled:opacity-50"
        >
          <Play className="w-4 h-4" />
          {running ? "Executing Suite..." : "Run All Tests"}
        </button>
      </div>

      {/* Summary Score Card */}
      <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase text-textMuted">Suite Health Score</span>
            <div className="text-4xl font-bold font-mono text-text mt-1 flex items-baseline gap-2">
              <span>
                {passingCount} / {totalCount}
              </span>
              <span className="text-base text-success font-normal">({passPercentage}% Passing)</span>
            </div>
          </div>

          <div className="w-full sm:w-64 space-y-2">
            <div className="flex justify-between text-xs font-mono text-textMuted">
              <span>Regression Gate Threshold</span>
              <span>100% Target</span>
            </div>
            <div className="h-3 w-full bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-success transition-all duration-500 rounded-full"
                style={{ width: `${passPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tests List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-text">Generated Incident Test Assertions</h2>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="h-20 rounded-xl skeleton" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {tests.map((test) => (
              <div
                key={test.id}
                className="p-5 rounded-2xl bg-surface border border-border flex items-center justify-between gap-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-surfaceHover border border-border">
                    {test.status === "PASSING" && <CheckSquare className="w-5 h-5 text-success" />}
                    {test.status === "FAILING" && <XCircle className="w-5 h-5 text-danger" />}
                    {test.status === "RUNNING" && (
                      <RefreshCw className="w-5 h-5 text-primary animate-spin" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text">{test.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-textMuted font-mono mt-1">
                      <span>Source Incident: {test.incidentId}</span>
                      <span>•</span>
                      <span>Last run: {new Date(test.lastRunAt).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>

                <StatusBadge status={test.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}



