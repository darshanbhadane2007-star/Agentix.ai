import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const upperStatus = status ? status.toUpperCase() : "UNKNOWN";

  let colorClasses = "bg-surfaceHover text-textMuted border-border";

  switch (upperStatus) {
    case "OK":
    case "RESOLVED":
    case "SUCCESS":
    case "PASSING":
    case "APPROVED":
      colorClasses = "bg-success/15 text-success border-success/30";
      break;
    case "INCIDENT":
    case "FAILED":
    case "FAILING":
    case "REJECTED":
      colorClasses = "bg-danger/15 text-danger border-danger/30";
      break;
    case "WARNING":
    case "OPEN":
      colorClasses = "bg-warning/15 text-warning border-warning/30";
      break;
    case "INVESTIGATING":
    case "RUNNING":
      colorClasses = "bg-primary/15 text-primary border-primary/30 animate-pulse";
      break;
    case "PENDING":
      colorClasses = "bg-surfaceHover text-textMuted border-border";
      break;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border font-mono tracking-wide",
        colorClasses,
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}



