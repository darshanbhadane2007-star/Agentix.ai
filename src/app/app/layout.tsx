"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  Search,
  AlertCircle,
  RefreshCw,
  CheckSquare,
  Shield,
  ShieldCheck,
  FileText,
  Settings,
  UserCircle,
  LogOut,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainNavItems = [
  { name: "Overview", href: "/app/overview", icon: LayoutDashboard },
  { name: "Traces", href: "/app/traces", icon: Search },
  { name: "Incidents", href: "/app/incidents", icon: AlertCircle, iconColor: "text-warning" },
  { name: "Replays", href: "/app/replays", icon: RefreshCw, iconColor: "text-accent" },
  { name: "Regression Tests", href: "/app/regression-cases", icon: CheckSquare, iconColor: "text-success" },
  { name: "Fix Lab", href: "/app/fix-lab", icon: Shield, iconColor: "text-primary" },
  { name: "Release Guard", href: "/app/releases", icon: ShieldCheck, iconColor: "text-success" }
];

const secondaryNavItems = [
  { name: "Audit Log", href: "/app/audit-log", icon: FileText }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [environment, setEnvironment] = useState("Production");

  const handleSignOut = () => {
    router.push("/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-surface border-r border-border p-4 justify-between w-64 select-none">
      <div className="space-y-6">
        {/* Logo */}
        <Link href="/app/overview" className="flex items-center gap-2.5 px-2 font-bold text-lg text-text">
          <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
            <Activity className="w-5 h-5" />
          </div>
          <span>Agentrix</span>
        </Link>

        {/* Org & Environment Selectors */}
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-surfaceHover border border-border text-xs font-semibold text-text">
            <span className="truncate">Acme Corp</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary text-[10px] uppercase font-mono">ORG</span>
          </div>

          <div className="relative">
            <select
              value={environment}
              onChange={(e) => setEnvironment(e.target.value)}
              className="w-full h-9 px-3 pr-8 rounded-lg bg-background border border-border text-text text-xs appearance-none font-mono focus:outline-none focus:border-primary"
            >
              <option value="Production">Env: Production</option>
              <option value="Staging">Env: Staging</option>
              <option value="Development">Env: Development</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-textMuted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Main Navigation Links */}
        <nav className="space-y-1">
          <div className="px-2 text-[10px] font-mono text-textMuted uppercase tracking-wider mb-2">
            Platform Modules
          </div>
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-textMuted hover:text-text hover:bg-surfaceHover"
                )}
              >
                <Icon className={cn("w-4 h-4 shrink-0", !isActive && item.iconColor ? item.iconColor : "")} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Secondary Links */}
        <nav className="space-y-1 pt-4 border-t border-border">
          <div className="px-2 text-[10px] font-mono text-textMuted uppercase tracking-wider mb-2">
            System & Settings
          </div>
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-surfaceHover text-text"
                    : "text-textMuted hover:text-text hover:bg-surfaceHover"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Info & Logout */}
      <div className="pt-4 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <UserCircle className="w-8 h-8 text-textMuted shrink-0" />
          <div className="truncate">
            <div className="text-xs font-semibold text-text truncate">engineer@acme.com</div>
            <div className="text-[10px] text-textMuted font-mono uppercase">Engineer</div>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="p-2 text-textMuted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background text-text">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Drawer Header */}
      <div className="md:hidden flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 border-b border-border bg-surface flex items-center justify-between sticky top-0 z-40">
          <Link href="/app/overview" className="flex items-center gap-2 font-bold text-text">
            <Activity className="w-5 h-5 text-primary" />
            Agentrix
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-textMuted hover:text-text"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="fixed inset-0 top-16 z-50 bg-background/95 backdrop-blur-sm md:hidden">
            <SidebarContent />
          </div>
        )}

        <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Desktop Main Content */}
      <div className="hidden md:flex flex-1 flex-col min-w-0 overflow-y-auto max-w-7xl mx-auto p-8">
        {children}
      </div>
    </div>
  );
}


