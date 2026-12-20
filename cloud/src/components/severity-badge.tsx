import React from "react";
import { cn } from "@/lib/utils";

interface SeverityBadgeProps {
  severity: "SEV1" | "SEV2" | "SEV3" | string;
  className?: string;
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  let styles = "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  if (severity === "SEV1") {
    styles = "bg-danger/20 text-danger border-danger/30";
  } else if (severity === "SEV2") {
    styles = "bg-warning/20 text-warning border-warning/30";
  }

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide font-mono",
        styles,
        className
      )}
    >
      {severity}
    </span>
  );
}



