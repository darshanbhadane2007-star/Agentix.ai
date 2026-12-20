"use client";
import React from "react";
import { motion } from "framer-motion";
import { Span } from "@/lib/store";
import { cn } from "@/lib/utils";

interface SpanTimelineProps {
  spans: Span[];
  totalDuration: number;
  onSelectSpan?: (span: Span) => void;
}

export function SpanTimeline({ spans, totalDuration, onSelectSpan }: SpanTimelineProps) {
  const getSpanColor = (type: Span["type"], status?: string) => {
    if (status === "error" || type === "error") return "bg-danger text-white";
    switch (type) {
      case "llm":
        return "bg-primary text-white";
      case "tool":
        return "bg-accent text-white";
      case "retrieval":
        return "bg-teal-500 text-white";
      case "policy":
        return "bg-warning text-black";
      default:
        return "bg-primary text-white";
    }
  };

  return (
    <div className="space-y-3 p-4 rounded-2xl bg-surface border border-border">
      <div className="flex justify-between items-center text-xs text-textMuted pb-2 border-b border-border font-mono">
        <span>Span Execution Waterfall</span>
        <span>Total: {totalDuration}ms</span>
      </div>

      <div className="space-y-2.5 pt-1">
        {spans.map((span, index) => {
          const widthPercent = Math.max((span.durationMs / totalDuration) * 100, 4);

          return (
            <div
              key={span.id || index}
              onClick={() => onSelectSpan && onSelectSpan(span)}
              className="group cursor-pointer hover:bg-surfaceHover/50 p-1.5 rounded-lg transition-colors"
            >
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="font-semibold text-text flex items-center gap-2">
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded text-[10px] uppercase font-bold",
                      getSpanColor(span.type, span.status)
                    )}
                  >
                    {span.type}
                  </span>
                  {span.name}
                </span>
                <span className="text-textMuted">{span.durationMs}ms</span>
              </div>

              {/* Progress bar container */}
              <div className="h-3 w-full bg-background rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${widthPercent}%` }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
                  className={cn(
                    "h-full rounded-full transition-all duration-200 relative group-hover:brightness-125",
                    getSpanColor(span.type, span.status)
                  )}
                >
                  {/* Hover tooltip hint */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-surface border border-border px-2 py-1 rounded text-[10px] text-text whitespace-nowrap z-20 pointer-events-none transition-opacity shadow-lg">
                    {span.name}: {span.durationMs}ms ({widthPercent.toFixed(1)}%)
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



