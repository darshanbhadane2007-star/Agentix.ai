import React from "react";

export default function ReleasesLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-48 h-8 rounded skeleton" />
      <div className="h-48 rounded-2xl skeleton" />
      <div className="h-64 rounded-2xl skeleton" />
    </div>
  );
}



