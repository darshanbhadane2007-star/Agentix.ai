import React from "react";

export default function RegressionCasesLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-48 h-8 rounded skeleton" />
      <div className="h-32 rounded-2xl skeleton" />
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="h-20 rounded-xl skeleton" />
        ))}
      </div>
    </div>
  );
}



