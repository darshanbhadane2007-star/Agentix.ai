"use client";
import React, { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center rounded-2xl bg-surface border border-border">
      <div className="p-4 rounded-2xl bg-danger/10 text-danger border border-danger/20 mb-4">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h2 className="text-xl font-bold text-text mb-2">Something went wrong</h2>
      <p className="text-sm text-textMuted max-w-md mb-6 font-mono">
        {error.message || "An unexpected error occurred while processing dashboard telemetry."}
      </p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  );
}



