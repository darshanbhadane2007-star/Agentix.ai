"use client";
import React from "react";
import { CheckCircle2, Server } from "lucide-react";

export default function StatusPage() {
  const services = [
    { name: "US-East Telemetry Collector", status: "Operational", uptime: "99.99%" },
    { name: "EU-West Telemetry Collector", status: "Operational", uptime: "99.98%" },
    { name: "Sandbox Replay Engine", status: "Operational", uptime: "99.95%" },
    { name: "Root-Cause AI Diagnostics", status: "Operational", uptime: "99.99%" },
    { name: "Web Dashboard & API Gateway", status: "Operational", uptime: "100.00%" }
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-4xl mx-auto space-y-12">
      <div className="flex items-center justify-between p-6 bg-success/10 border border-success/30 rounded-2xl">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-success" />
          <div>
            <h1 className="text-xl font-bold text-text">All Systems Operational</h1>
            <p className="text-xs text-textMuted font-mono">Global Uptime: 99.98% over last 90 days</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-mono font-bold">
          LIVE
        </span>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-text">Regional Services & Systems</h2>
        <div className="space-y-4">
          {services.map((svc, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-surface border border-border space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-text flex items-center gap-2">
                  <Server className="w-4 h-4 text-primary" />
                  {svc.name}
                </span>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-success">{svc.status}</span>
                  <span className="text-textMuted">{svc.uptime}</span>
                </div>
              </div>

              {/* 90-Day Uptime Segment Bar */}
              <div className="flex gap-1 h-3 w-full">
                {Array.from({ length: 45 }).map((_, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex-1 bg-success/80 rounded-sm hover:brightness-125 transition-all"
                    title={`Day ${45 - bIdx}: Operational (100% uptime)`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


