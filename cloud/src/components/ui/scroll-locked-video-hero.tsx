"use client";

/**
 * Scroll-Locked Video Hero
 *
 * A pinned video background that stays locked to the viewport while the
 * user scrolls through a 3x-viewport-tall runway. Feature cards slide in
 * horizontally and fade in/out as the user scrolls, driven by framer-motion's
 * useScroll + useTransform hooks.
 *
 * Drop your video at /public/videos/agentix-world.mp4 — currently uses a
 * public CDN placeholder loop until the asset is available.
 */

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Activity, Cpu, Layers, RefreshCw, Shield, FileCode2 } from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    title: "Span Waterfall",
    body: "Multi-turn agent spans, LLM calls, and tool interactions on a single timeline.",
    accent: "from-blue-500/30 to-cyan-500/20",
  },
  {
    icon: Shield,
    title: "Root-Cause AI",
    body: "Diagnoses broken tool schemas, prompt leaks, and infinite loops automatically.",
    accent: "from-violet-500/30 to-fuchsia-500/20",
  },
  {
    icon: RefreshCw,
    title: "1-Click Replay",
    body: "Deterministic replay of failed turns in a zero-impact sandbox with state mocking.",
    accent: "from-emerald-500/30 to-teal-500/20",
  },
  {
    icon: FileCode2,
    title: "Failure → Test",
    body: "Convert production failures into pytest and CI/CD assertion suites automatically.",
    accent: "from-amber-500/30 to-orange-500/20",
  },
];

const VIDEO_SRC = "/videos/agentix-world.mp4";
const POSTER_SRC = "/videos/agentix-world-poster.jpg";

function FeatureCard({
  feature,
  index,
  progress,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  // Each card enters when its slot arrives, fully visible in the middle,
  // then exits as the next slot takes over.
  const start = index * 0.22;
  const peak = start + 0.12;
  const end = start + 0.24;

  const x = useTransform(
    progress,
    [start, peak, end],
    ["60%", "0%", "-60%"]
  );
  const opacity = useTransform(
    progress,
    [start, peak, end],
    [0, 1, 0]
  );
  const scale = useTransform(progress, [start, peak, end], [0.92, 1, 0.92]);

  const Icon = feature.icon;

  return (
    <motion.div
      style={{ x, opacity, scale }}
      className="absolute inset-0 flex items-center justify-center px-6"
    >
      <div className="relative w-full max-w-2xl">
        <div
          className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${feature.accent} blur-2xl opacity-50`}
        />
        <div className="relative rounded-3xl border border-border bg-surface/80 backdrop-blur-xl p-10 shadow-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
              <Icon className="w-6 h-6" />
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-textMuted">
              {String(index + 1).padStart(2, "0")} / {String(FEATURES.length).padStart(2, "0")}
            </div>
          </div>
          <h3 className="text-4xl font-bold text-text mb-4">{feature.title}</h3>
          <p className="text-lg text-textMuted leading-relaxed">{feature.body}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function ScrollLockedVideoHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Headline fades out as the user begins to scroll into the cards.
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0]);
  const headlineY = useTransform(scrollYProgress, [0, 0.18], [0, -80]);

  // Scroll-progress bar at the bottom of the pinned section.
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] bg-background"
      aria-label="Agentix AI world"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Video background — locked to the viewport while user scrolls */}
        <video
          className="absolute inset-0 w-full h-full object-cover -z-10"
          autoPlay
          muted
          loop
          playsInline
          poster={POSTER_SRC}
          src={VIDEO_SRC}
        />

        {/* Dark vignette so text stays readable on any frame */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/85 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,15,24,0.85)_85%)] -z-10" />

        {/* Headline layer — fades out as user scrolls */}
        <motion.div
          style={{ opacity: headlineOpacity, y: headlineY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Agentix.AI World</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text max-w-4xl leading-tight mb-6">
            Inside the <span className="text-primary">Agentix.AI</span> world
          </h1>
          <p className="text-lg text-textMuted max-w-xl">
            Scroll to explore how production AI agents are observed, diagnosed,
            replayed, and gated.
          </p>
          <div className="mt-10 text-textMuted text-xs font-mono animate-pulse">
            ↓ scroll
          </div>
        </motion.div>

        {/* Feature cards — slide in horizontally tied to scroll progress */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {FEATURES.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={i}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Scroll progress bar — bottom of the pinned section */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-border/40 z-30">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-primary"
          />
        </div>

        {/* Top brand bar */}
        <div className="absolute top-0 left-0 right-0 z-30 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-text">
            <Activity className="w-5 h-5 text-primary" />
            Agentrix
          </div>
          <div className="text-xs font-mono text-textMuted hidden md:block">
            <Cpu className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5" />
            Live telemetry · 142,890 traces
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollLockedVideoHero;

