"use client";
import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Activity, Menu, X, LogOut, LayoutDashboard } from "lucide-react";

const navLinks = [
  { name: "Product", href: "/product" },
  { name: "Demo", href: "/demo", highlight: true },
  { name: "Developers", href: "/developers" },
  { name: "Playbook", href: "/playbook" },
  { name: "Security", href: "/security" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, status } = useSession();

  const isAuthenticated = status === "authenticated";
  const isLoading = status === "loading";

  return (
    <header
      data-state={menuOpen ? "active" : ""}
      className="group sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex h-16 items-center px-6 justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg tracking-tight text-text"
          >
            <Activity className="w-5 h-5 text-primary" />
            Agentrix
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors hover:text-text ${
                  link.highlight ? "text-warning" : "text-textMuted"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {isLoading ? (
            <div className="w-20 h-8 bg-surface animate-pulse rounded-md" />
          ) : isAuthenticated ? (
            <>
              <Link
                href="/app/overview"
                className="px-4 py-2 text-sm bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-md font-medium transition-colors flex items-center gap-2"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-textMuted hover:text-danger transition-colors px-3 py-2 flex items-center gap-2"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-textMuted hover:text-text transition-colors px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                href="/demo"
                className="px-4 py-2 text-sm bg-warning hover:bg-warning/90 text-black rounded-md font-semibold transition-colors"
              >
                Try Demo
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative z-20 p-2 text-textMuted hover:text-text transition-colors"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-surface px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium py-1 transition-colors hover:text-text ${
                link.highlight ? "text-warning" : "text-textMuted"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t border-border pt-4 flex flex-col gap-2">
            {isLoading ? (
              <div className="w-full h-10 bg-surface animate-pulse rounded-md" />
            ) : isAuthenticated ? (
              <>
                <Link
                  href="/app/overview"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2 text-sm bg-primary/10 text-primary border border-primary/30 rounded-md font-medium text-center transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="px-4 py-2 text-sm text-textMuted hover:text-danger transition-colors text-center"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-textMuted hover:text-text py-1"
                >
                  Sign In
                </Link>
                <Link
                  href="/demo"
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2 text-sm bg-warning hover:bg-warning/90 text-black rounded-md font-semibold text-center transition-colors"
                >
                  Try Demo
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

