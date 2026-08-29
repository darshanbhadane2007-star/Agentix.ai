"use client";
import React, { useState, FormEvent, Suspense, useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  Activity,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Smartphone,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import {
  startPhoneOtp,
  confirmPhoneOtp,
  signInWithGoogle,
  exchangeFirebaseToken,
  firebaseIsConfigured,
} from "@/components/firebase-auth";

type LoginMode = "credentials" | "otp";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<LoginMode>("credentials");
  const router = useRouter();
  const searchParams = useSearchParams();

  // Email/Password state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // OTP state
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);

  // Common state
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Validate callbackUrl against an allowlist of safe internal paths.
  const ALLOWED_CALLBACKS = [
    "/app/overview",
    "/app/traces",
    "/app/incidents",
    "/app/replays",
    "/app/releases",
    "/app/regression-tests",
    "/app/security",
    "/app/status",
  ];
  const rawCallback = searchParams.get("callbackUrl") || "";
  const callbackUrl = ALLOWED_CALLBACKS.includes(rawCallback)
    ? rawCallback
    : "/app/overview";

  // Handle OTP countdown timer
  React.useEffect(() => {
    if (otpCountdown > 0) {
      const timer = setTimeout(() => setOtpCountdown(otpCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCountdown]);

  // Send OTP via Firebase
  const handleRequestOtp = useCallback(async () => {
    setError(null);

    if (!phoneNumber) {
      setError("Please enter your phone number.");
      return;
    }

    if (!phoneNumber.startsWith("+")) {
      setError("Phone number must be in E.164 format (e.g. +919876543210).");
      return;
    }

    setLoading(true);
    try {
      // Use the legacy server-side OTP flow (works without Firebase config)
      // Falls back to the local /api/auth/request-otp endpoint so the page
      // still works if Firebase env vars are not set.
      const hasFirebase = firebaseIsConfigured();
      if (hasFirebase) {
        await startPhoneOtp(phoneNumber);
      } else {
        const response = await fetch("/api/auth/request-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message || "Failed to send OTP");
          return;
        }
      }
      setOtpSent(true);
      setOtpCountdown(300);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [phoneNumber]);

  // Verify OTP
  const handleVerifyOtp = useCallback(async () => {
    setError(null);

    if (!otp || otp.length !== 6) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      const hasFirebase = firebaseIsConfigured();
      if (hasFirebase) {
        // Firebase flow
        const { idToken, phoneNumber: confirmedPhone } = await confirmPhoneOtp(
          otp
        );
        await exchangeFirebaseToken(
          { idToken, phoneNumber: confirmedPhone },
          callbackUrl
        );
      } else {
        // Legacy server flow
        const response = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber, otp }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message || "Invalid OTP");
          return;
        }
        const result = await signIn("credentials", {
          email: data.user.email || `phone:${data.user.phoneNumber}`,
          phoneNumber: data.user.phoneNumber,
          userId: data.user.id,
          orgId: data.user.orgId,
          role: data.user.role,
          name: data.user.name,
          redirect: false,
          bridge: data.bridge,
        });
        if (result?.error) {
          setError("Failed to establish session. Please try again.");
          return;
        }
        window.location.href = callbackUrl;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [phoneNumber, otp, callbackUrl]);

  // Email/Password login
  const handleCredentialsLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!result) {
        setError("Sign-in failed. Please try again.");
        return;
      }
      if (result.error) {
        setError("Invalid email or password.");
        return;
      }
      window.location.href = result.url || callbackUrl;
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Google OAuth via Firebase
  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const hasFirebase = firebaseIsConfigured();
      if (hasFirebase) {
        const { idToken, email, name, image } = await signInWithGoogle();
        await exchangeFirebaseToken(
          { idToken, email, name, image },
          callbackUrl
        );
      } else {
        // Fallback to NextAuth direct Google OAuth
        await signIn("google", { callbackUrl });
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not start Google sign-in."
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left side — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden border-r border-border">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-[120px]" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight text-text"
          >
            <Activity className="w-6 h-6 text-primary" />
            Agentix
          </Link>

          <div className="space-y-8 max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
              <Sparkles className="w-3 h-3" />
              Trusted by 200+ AI teams
            </div>

            <div>
              <h1 className="text-4xl xl:text-5xl font-bold text-text leading-tight tracking-tight">
                Debug AI agents{" "}
                <span className="text-primary">before users feel it.</span>
              </h1>
              <p className="text-textMuted mt-4 text-lg leading-relaxed">
                Capture production failures, replay them in a sandbox, and
                validate fixes — all without writing extra instrumentation.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-success/10 border border-success/30 p-2 rounded-lg">
                  <Zap className="w-4 h-4 text-success" />
                </div>
                <div>
                  <div className="text-text font-medium text-sm">
                    One-line instrumentation
                  </div>
                  <div className="text-textMuted text-xs">
                    Drop in the SDK. No schema changes.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-warning/10 border border-warning/30 p-2 rounded-lg">
                  <Shield className="w-4 h-4 text-warning" />
                </div>
                <div>
                  <div className="text-text font-medium text-sm">
                    SOC 2 ready
                  </div>
                  <div className="text-textMuted text-xs">
                    Self-host or VPC. Your data, your control.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-textMuted">
            <span className="text-text font-medium">2,847 incidents</span>{" "}
            prevented this week across all customer tenants
          </div>
        </div>
      </div>

      {/* Right side — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="lg:hidden flex items-center gap-2 font-bold text-lg tracking-tight text-text mb-8"
          >
            <Activity className="w-5 h-5 text-primary" />
            Agentix
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-text tracking-tight">
              Welcome back
            </h2>
            <p className="text-textMuted mt-2 text-sm">
              Sign in to your Agentix dashboard
            </p>
          </div>

          {/* reCAPTCHA container — required for Firebase phone auth */}
          <div id="recaptcha-container"></div>

          {/* Mode Toggle */}
          <div className="flex items-center gap-1 p-1 bg-surface border border-border rounded-lg mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("credentials");
                setError(null);
                setOtpSent(false);
              }}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                mode === "credentials"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-textMuted hover:text-text"
              }`}
            >
              <Mail className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5" />
              Email
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("otp");
                setError(null);
                setOtpSent(false);
              }}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all ${
                mode === "otp"
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-textMuted hover:text-text"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5" />
              Phone
            </button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm mb-4">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Credentials Form */}
          {mode === "credentials" && (
            <form onSubmit={handleCredentialsLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-textMuted uppercase tracking-wider"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    disabled={loading}
                    className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface border border-border text-text placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors disabled:opacity-50"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="password"
                    className="text-xs font-medium text-textMuted uppercase tracking-wider"
                  >
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs text-primary hover:underline"
                  >
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    disabled={loading}
                    className="w-full h-11 pl-10 pr-10 rounded-lg bg-surface border border-border text-text placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors disabled:opacity-50"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-textMuted hover:text-text transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-primary hover:bg-primaryHover text-white font-medium rounded-lg transition-all duration-200 text-sm active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-textMuted">or continue with</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full h-11 bg-surface border border-border text-text hover:bg-surfaceHover rounded-lg flex items-center justify-center gap-2 text-sm font-medium transition-colors disabled:opacity-50"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Continue with Google
              </button>
            </form>
          )}

          {/* OTP Form */}
          {mode === "otp" && (
            <div className="space-y-4">
              {!otpSent ? (
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-xs font-medium text-textMuted uppercase tracking-wider"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textMuted" />
                      <input
                        id="phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        autoComplete="tel"
                        disabled={loading}
                        className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface border border-border text-text placeholder:text-textMuted/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors disabled:opacity-50"
                        placeholder="+919876543210"
                      />
                    </div>
                    <p className="text-xs text-textMuted mt-1">
                      E.164 format with country code
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleRequestOtp}
                    className="w-full h-11 bg-primary hover:bg-primaryHover text-white font-medium rounded-lg transition-all duration-200 text-sm active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending OTP…
                      </>
                    ) : (
                      <>
                        <Smartphone className="w-4 h-4" />
                        Send OTP via SMS
                      </>
                    )}
                  </button>
                </>
              ) : (
                <>
                  <div className="p-3 rounded-lg bg-success/10 border border-success/30 text-success text-sm">
                    <p className="font-medium">OTP sent to {phoneNumber}</p>
                    {otpCountdown > 0 && (
                      <p className="text-xs mt-1 opacity-80">
                        Expires in{" "}
                        {Math.floor(otpCountdown / 60)}:
                        {String(otpCountdown % 60).padStart(2, "0")}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="otp"
                      className="text-xs font-medium text-textMuted uppercase tracking-wider"
                    >
                      Enter OTP
                    </label>
                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ""))
                      }
                      autoComplete="one-time-code"
                      disabled={loading}
                      className="w-full h-14 px-4 rounded-lg bg-surface border border-border text-text text-center text-2xl tracking-[0.5em] placeholder:text-textMuted/30 font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors disabled:opacity-50"
                      placeholder="• • • • • •"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={loading || otp.length !== 6}
                    onClick={handleVerifyOtp}
                    className="w-full h-11 bg-primary hover:bg-primaryHover text-white font-medium rounded-lg transition-all duration-200 text-sm active:scale-[0.98] shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying…
                      </>
                    ) : (
                      <>
                        Verify OTP
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtp("");
                        setError(null);
                      }}
                      className="text-sm text-textMuted hover:text-text transition-colors"
                    >
                      Change number
                    </button>
                    <button
                      type="button"
                      onClick={handleRequestOtp}
                      disabled={loading || otpCountdown > 0}
                      className="text-sm text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {otpCountdown > 0
                        ? `Resend in ${otpCountdown}s`
                        : "Resend OTP"}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          <p className="text-sm text-textMuted mt-8 text-center">
            Don&apos;t have an account?{" "}
            <a
              href="#"
              className="text-primary hover:underline font-medium"
            >
              Request access
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
