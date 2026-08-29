"use client";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Shield,
  RefreshCw,
  Search,
  CheckCircle2,
  Terminal,
  Cpu,
  AlertTriangle,
  FileCode2,
  Lock,
  Layers
} from "lucide-react";
import { CodeBlock } from "@/components/code-block";

export default function LandingPage() {
  const partnerLogos = [
    { name: "OpenAI", src: "https://html.tailus.io/blocks/customers/openai.svg" },
    { name: "GitHub", src: "https://html.tailus.io/blocks/customers/github.svg" },
    { name: "Vercel", src: "https://html.tailus.io/blocks/customers/vercel.svg" },
    { name: "NVIDIA", src: "https://html.tailus.io/blocks/customers/nvidia.svg" },
    { name: "Tailwind CSS", src: "https://html.tailus.io/blocks/customers/tailwindcss.svg" },
    { name: "Zapier", src: "https://html.tailus.io/blocks/customers/zapier.svg" },
    { name: "Laravel", src: "https://html.tailus.io/blocks/customers/laravel.svg" }
  ];

  const workflowSteps = [
    {
      num: "01",
      icon: <Search className="w-6 h-6 text-danger" />,
      boxBg: "bg-danger/10 border-danger/20",
      title: "Detect",
      description: "Automatic trace capturing for LLM calls, tool loops, and RAG retrieval failures in production."
    },
    {
      num: "02",
      icon: <AlertTriangle className="w-6 h-6 text-warning" />,
      boxBg: "bg-warning/10 border-warning/20",
      title: "Diagnose",
      description: "Automated root-cause analysis pinpoints stale vector indices, jailbreaks, and infinite tool calls."
    },
    {
      num: "03",
      icon: <RefreshCw className="w-6 h-6 text-accent" />,
      boxBg: "bg-accent/10 border-accent/20",
      title: "Replay",
      description: "Safely isolate and deterministic replay failed execution turns in a zero-impact sandbox."
    },
    {
      num: "04",
      icon: <CheckCircle2 className="w-6 h-6 text-success" />,
      boxBg: "bg-success/10 border-success/20",
      title: "Validate",
      description: "Turn production failures into automated regression test cases before shipping fixes."
    }
  ];

  const features = [
    {
      icon: <Layers className="w-6 h-6 text-primary" />,
      title: "Span Waterfall Observability",
      description: "Visualize multi-turn agent spans, LLM calls, and tool interactions on a high-precision timeline."
    },
    {
      icon: <Shield className="w-6 h-6 text-primary" />,
      title: "Automated Root-Cause AI",
      description: "AI-driven diagnostics analyze broken tool schemas and prompt leaks with instant explanations."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-primary" />,
      title: "1-Click Replay Sandbox",
      description: "Reproduce exact agent failure states with state mocking and system prompt tweaking."
    },
    {
      icon: <FileCode2 className="w-6 h-6 text-primary" />,
      title: "Failure-to-Test Generator",
      description: "Automatically convert real-world production failures into pytest & CI/CD assertion suites."
    },
    {
      icon: <Lock className="w-6 h-6 text-primary" />,
      title: "Release Quality Guard",
      description: "Prevent degraded agent prompt versions from deploying with quality and safety score gates."
    },
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "Zero-Latency SDK",
      description: "Non-blocking async telemetry collectors for Python, LangChain, LlamaIndex, and AutoGen."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-6 relative z-10">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>Agentrix Platform 2.0</span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text max-w-4xl leading-tight mb-6 relative z-10">
          Your AI agent failed. <br />
          <span className="text-primary">Turn that failure into a test.</span>
        </h1>

        {/* Sub-copy */}
        <p className="text-lg text-textMuted max-w-2xl mb-8 relative z-10">
          Capture production AI agent failures, explain root causes, replay them safely in a sandbox, and validate fixes before users see them again.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 relative z-10">
          <Link
            href="/app/overview"
            className="px-6 py-3 bg-primary hover:bg-primaryHover text-white font-medium rounded-xl transition-all duration-200 text-sm shadow-xl shadow-primary/25 flex items-center gap-2"
          >
            Start Debugging Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/demo"
            className="px-6 py-3 bg-surface hover:bg-surfaceHover border border-border text-text font-medium rounded-xl transition-colors text-sm"
          >
            Watch Interactive Demo
          </Link>
        </div>

        {/* 3D Dashboard Mockup */}
        <div className="w-full max-w-5xl relative z-10 [perspective:1200px]">
          <div className="w-full bg-surface border border-border rounded-2xl p-4 shadow-2xl [transform:rotateX(12deg)] transition-transform duration-700 hover:[transform:rotateX(0deg)] [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]">
            {/* Browser Chrome */}
            <div className="flex items-center justify-between pb-3 border-b border-border mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-danger/80" />
                <div className="w-3 h-3 rounded-full bg-warning/80" />
                <div className="w-3 h-3 rounded-full bg-success/80" />
              </div>
              <div className="px-4 py-1 rounded-md bg-background border border-border text-xs text-textMuted font-mono">
                https://app.Agentrix.ai/app/overview
              </div>
              <div className="w-12" />
            </div>

            {/* Internal Dashboard View */}
            <div className="grid grid-cols-4 gap-4 mb-4 text-left">
              <div className="p-3 rounded-xl bg-surfaceHover border border-border">
                <div className="text-xs text-textMuted">Total Traces</div>
                <div className="text-xl font-bold font-mono text-text">142,890</div>
              </div>
              <div className="p-3 rounded-xl bg-surfaceHover border border-border">
                <div className="text-xs text-textMuted">Open Incidents</div>
                <div className="text-xl font-bold font-mono text-danger">3 Active</div>
              </div>
              <div className="p-3 rounded-xl bg-surfaceHover border border-border">
                <div className="text-xs text-textMuted">Safe Replays</div>
                <div className="text-xl font-bold font-mono text-success">1,402</div>
              </div>
              <div className="p-3 rounded-xl bg-surfaceHover border border-border">
                <div className="text-xs text-textMuted">Safety Score</div>
                <div className="text-xl font-bold font-mono text-accent">99.4%</div>
              </div>
            </div>

            <div className="h-44 bg-surfaceHover/60 rounded-xl border border-border p-4 flex items-center justify-center font-mono text-xs text-textMuted">
              [ Interactive Recharts Agent Failure Timeline Component ]
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERS BAR */}
      <section className="py-12 border-y border-border bg-surface/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-mono uppercase text-textMuted tracking-wider mb-8">
            Trusted by AI engineering teams at scale
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-70">
            {partnerLogos.map((logo) => (
              // Decorative partner logo placeholder — external SVG, intentionally not optimized
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className="h-6 object-contain dark:invert transition-opacity hover:opacity-100"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORKFLOW STEPS */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            The Agentrix Workflow
          </h2>
          <p className="text-textMuted text-base max-w-xl mx-auto">
            From production anomaly detection to automated regression test suite integration.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-danger/40 via-accent/40 to-success/40 pointer-events-none" />

          {workflowSteps.map((step) => (
            <div
              key={step.num}
              className="relative flex flex-col items-center text-center group bg-surface border border-border p-6 rounded-2xl hover:border-primary/40 transition-colors"
            >
              <div className="font-mono text-xs text-textMuted mb-4">{step.num}</div>
              <div className={`p-4 rounded-2xl border ${step.boxBg} mb-4 relative z-10 group-hover:scale-110 transition-transform`}>
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{step.title}</h3>
              <p className="text-sm text-textMuted">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURE GRID */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full border-t border-border">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Engineered for Production Agent Reliability
          </h2>
          <p className="text-textMuted text-base max-w-xl mx-auto">
            Everything you need to observe, debug, replay, and gate AI deployments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mb-4 text-primary group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{feat.title}</h3>
              <p className="text-sm text-textMuted leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="py-20 px-6 max-w-5xl mx-auto w-full text-center">
        <div className="bg-surface border border-border rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 blur-3xl pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Stop debugging agents with print statements
          </h2>
          <p className="text-textMuted text-base max-w-xl mx-auto mb-8">
            Install our zero-dependency Python SDK and capture your first trace in less than 2 minutes.
          </p>

          <div className="inline-block max-w-md w-full mb-8">
            <CodeBlock code="pip install agentrix" language="bash" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/app/overview"
              className="px-6 py-3 bg-primary hover:bg-primaryHover text-white font-medium rounded-xl transition-all duration-200 text-sm shadow-xl shadow-primary/25"
            >
              Open Dashboard
            </Link>
            <Link
              href="/developers"
              className="px-6 py-3 bg-background border border-border text-text font-medium rounded-xl transition-colors text-sm hover:bg-surfaceHover"
            >
              Read Developer Specs
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="border-t border-border bg-surface/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-text">
            <Activity className="w-5 h-5 text-primary" />
            Agentrix
          </div>
          <div className="flex items-center gap-6 text-sm text-textMuted">
            <Link href="/product" className="hover:text-text">Product</Link>
            <Link href="/developers" className="hover:text-text">Developers</Link>
            <Link href="/playbook" className="hover:text-text">Playbook</Link>
            <Link href="/security" className="hover:text-text">Security</Link>
            <Link href="/status" className="hover:text-text">Status</Link>
          </div>
          <p className="text-xs text-textMuted font-mono">
            © {new Date().getFullYear()} Agentrix Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}


