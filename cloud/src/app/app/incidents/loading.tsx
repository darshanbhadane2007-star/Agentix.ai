import React from "react";

export default function IncidentsLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-48 h-8 rounded skeleton" />
      <div className="h-14 rounded-2xl skeleton" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="h-48 rounded-2xl skeleton" />
        ))}
      </div>
    </div>
  );
}



