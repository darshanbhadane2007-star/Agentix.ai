"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

interface KpiCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  loading?: boolean;
  className?: string;
}

export function KpiCard({
  icon,
  label,
  value,
  change,
  changeType = "neutral",
  loading = false,
  className
}: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState<number | string>(
    typeof value === "number" ? 0 : value
  );

  useEffect(() => {
    if (typeof value !== "number") {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const end = value;
    const duration = 1200; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * easedProgress);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setDisplayValue(end);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [value]);

  if (loading) {
    return (
      <div className={cn("p-6 rounded-2xl bg-surface border border-border space-y-4", className)}>
        <div className="flex items-center justify-between">
          <div className="w-24 h-4 rounded skeleton" />
          <div className="w-10 h-10 rounded-xl skeleton" />
        </div>
        <div className="w-32 h-8 rounded skeleton" />
        <div className="w-20 h-3 rounded skeleton" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "p-6 rounded-2xl bg-surface border border-border hover:border-primary/40 transition-all duration-300 relative overflow-hidden group shadow-lg shadow-black/20",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-textMuted">{label}</span>
        <div className="p-2.5 rounded-xl bg-surfaceHover border border-border text-primary group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>

      <div className="text-3xl font-bold font-mono text-text tracking-tight mb-2">
        {typeof value === "number" ? displayValue.toLocaleString() : displayValue}
      </div>

      {change && (
        <div className="flex items-center gap-1 text-xs font-medium">
          {changeType === "positive" && (
            <span className="flex items-center text-success gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" />
              {change}
            </span>
          )}
          {changeType === "negative" && (
            <span className="flex items-center text-danger gap-0.5">
              <ArrowDownRight className="w-3.5 h-3.5" />
              {change}
            </span>
          )}
          {changeType === "neutral" && (
            <span className="flex items-center text-textMuted gap-0.5">
              <Minus className="w-3.5 h-3.5" />
              {change}
            </span>
          )}
          <span className="text-textMuted/60 ml-1">vs last 30d</span>
        </div>
      )}
    </div>
  );
}



