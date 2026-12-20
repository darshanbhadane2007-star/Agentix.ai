import React from "react";

export default function FixLabLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="w-48 h-8 rounded skeleton" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="h-80 rounded-2xl skeleton" />
        <div className="lg:col-span-2 h-80 rounded-2xl skeleton" />
      </div>
    </div>
  );
}



