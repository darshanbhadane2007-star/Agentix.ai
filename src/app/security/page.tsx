"use client";
import React from "react";
import { Shield, Lock, EyeOff, Server, CheckCircle2 } from "lucide-react";

export default function SecurityPage() {
  const cards = [
    {
      icon: <Lock className="w-6 h-6 text-primary" />,
      title: "SOC 2 Type II Certified",
      description: "Audited enterprise security controls, end-to-end encryption at rest (AES-256) and in transit (TLS 1.3)."
    },
    {
      icon: <EyeOff className="w-6 h-6 text-accent" />,
      title: "On-Edge PII Redaction",
      description: "Automatic Regex and NLP-based redaction strips SSNs, credit cards, and API keys before leaving your network."
    },
    {
      icon: <Server className="w-6 h-6 text-success" />,
      title: "VPC & Single-Tenant Deployment",
      description: "Deploy Agentrix inside your AWS, GCP, or Azure Virtual Private Cloud with zero internet exposure."
    }
  ];

  return (
    <div className="min-h-screen bg-background py-16 px-6 max-w-6xl mx-auto space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-4">
          <Shield className="w-4 h-4" />
          Zero-Trust Observability Architecture
        </div>
        <h1 className="text-4xl font-bold text-text mb-4">
          Enterprise Security & Privacy
        </h1>
        <p className="text-textMuted text-base">
          Agentrix guarantees that your sensitive customer data, system prompts, and proprietary embeddings never leave your secure perimeter.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-surface border border-border space-y-3">
            <div className="p-3 rounded-xl bg-surfaceHover border border-border w-fit">{card.icon}</div>
            <h3 className="text-lg font-bold text-text">{card.title}</h3>
            <p className="text-sm text-textMuted">{card.description}</p>
          </div>
        ))}
      </div>

      {/* SVG Architecture Diagram */}
      <div className="p-8 rounded-3xl bg-surface border border-border space-y-6">
        <h2 className="text-xl font-bold text-text text-center">Data Protection Architecture</h2>
        <div className="flex justify-center">
          <svg width="600" height="200" viewBox="0 0 600 200" className="w-full max-w-2xl">
            <rect x="20" y="40" width="150" height="120" rx="12" fill="#121826" stroke="#2a354a" strokeWidth="2" />
            <text x="95" y="90" fill="#f8fafc" fontSize="14" fontWeight="bold" textAnchor="middle">Agent Runtime</text>
            <text x="95" y="115" fill="#94a3b8" fontSize="11" textAnchor="middle">(Python / Node SDK)</text>

            <path d="M 170 100 L 250 100" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4" />

            <rect x="250" y="40" width="150" height="120" rx="12" fill="#1c2436" stroke="#8b5cf6" strokeWidth="2" />
            <text x="325" y="90" fill="#f8fafc" fontSize="14" fontWeight="bold" textAnchor="middle">Edge PII Masker</text>
            <text x="325" y="115" fill="#10b981" fontSize="11" textAnchor="middle">Sanitized Stream</text>

            <path d="M 400 100 L 480 100" stroke="#10b981" strokeWidth="2" />

            <rect x="480" y="40" width="100" height="120" rx="12" fill="#121826" stroke="#2a354a" strokeWidth="2" />
            <text x="530" y="95" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">Agentrix</text>
            <text x="530" y="115" fill="#94a3b8" fontSize="11" textAnchor="middle">Vault</text>
          </svg>
        </div>
      </div>
    </div>
  );
}


