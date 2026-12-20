import React from "react";

export default function TraceDetailLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-32 h-6 rounded skeleton" />
      <div className="h-32 rounded-2xl skeleton" />
      <div className="h-96 rounded-2xl skeleton" />
    </div>
  );
}

