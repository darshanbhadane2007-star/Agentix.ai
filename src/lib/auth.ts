import type { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { getServerSession } from "next-auth";
import { randomUUID, randomBytes } from "crypto";
import { compare, hash } from "bcryptjs";

/**
 * Dev-mode user table. In production this would be a database with hashed
 * passwords; here we hash a known dev password at module load and verify on
 * sign-in so the auth path is real, not the previous "any non-empty password
 * wins" stub.
 *
 * Credentials come from environment variables so they don't ship in source.
 * Defaults keep local development working out of the box.
 */
const DEV_USER_EMAIL = process.env.DEV_USER_EMAIL ?? "engineer@acme.com";
const DEV_USER_PASSWORD = process.env.DEV_USER_PASSWORD ?? "agentrix-dev";
const DEV_USER_NAME = process.env.DEV_USER_NAME ?? "Alex Engineer";
const DEV_USER_ORG_ID = process.env.DEV_USER_ORG_ID ?? "org_acme_1";
const DEV_USER_ROLE = (process.env.DEV_USER_ROLE ?? "ADMIN") as "ADMIN" | "ENGINEER";

let devPasswordHashPromise: Promise<string> | null = null;
function getDevPasswordHash(): Promise<string> {
  if (!devPasswordHashPromise) {
    devPasswordHashPromise = hash(DEV_USER_PASSWORD, 10);
  }
  return devPasswordHashPromise;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        name: { label: "Name", type: "text" },
        phoneNumber: { label: "Phone", type: "text" },
        userId: { label: "User ID", type: "text" },
        orgId: { label: "Org ID", type: "text" },
        role: { label: "Role", type: "text" },
        bridge: { label: "Bridge", type: "text" },
      },

      async authorize(credentials, req) {
        if (!credentials) {
          return null;
        }

        // Phone-based auth (after OTP verification)
        if (credentials.phoneNumber && credentials.userId) {
          // Read the one-time OTP bridge cookie from the request headers.
          // The cookie is set by /api/auth/verify-otp or /api/auth/firebase-session.
          const cookieHeader = req?.headers?.cookie as string | undefined;
          const otpMatch = cookieHeader?.match(/otp_bridge=([^;]+)/);
          const expectedBridge = otpMatch?.[1];
          const providedBridge = credentials.bridge;

          if (!expectedBridge || !providedBridge || expectedBridge !== providedBridge) {
            // Bridge missing or invalid - fail authentication
            return null;
          }

          // Bridge validated - return user from OTP flow
          return {
            id: credentials.userId as string,
            name: (credentials.name as string) || "User",
            email: (credentials.email as string) || "",
            image: `https://avatar.vercel.sh/${(credentials.name as string || "user").replace(/\s+/g, "")}`,
            orgId: (credentials.orgId as string) || DEV_USER_ORG_ID,
            role: ((credentials.role as "ADMIN" | "ENGINEER") || "ENGINEER"),
          };
        }

        // Email/password auth
        if (!credentials.email || !credentials.password) {
          return null;
        }

        // Constant-time comparison via bcrypt; rejects wrong password.
        const isCorrectEmail = credentials.email.toLowerCase() === DEV_USER_EMAIL.toLowerCase();
        const expectedHash = await getDevPasswordHash();
        const isCorrectPassword = await compare(credentials.password, expectedHash);
        if (!isCorrectEmail || !isCorrectPassword) {
          return null;
        }

        return {
          id: `user_dev_${DEV_USER_ORG_ID}`,
          name: DEV_USER_NAME,
          email: DEV_USER_EMAIL,
          image: `https://avatar.vercel.sh/${DEV_USER_NAME.replace(/\s+/g, "")}`,
          orgId: DEV_USER_ORG_ID,
          role: DEV_USER_ROLE,
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8, // 8 hours
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.orgId = user.orgId;
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? "";
        session.user.orgId = (token.orgId as string | undefined) ?? "";
        session.user.role = (token.role as "ADMIN" | "ENGINEER" | undefined) ?? "ENGINEER";
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

/**
 * Server-side helper: get the current session or return null.
 * Use in route handlers that need authentication.
 */
export async function getSession(): Promise<Session | null> {
  return getServerSession(authOptions);
}

/**
 * Result type for session-aware handlers.
 *  - { ok: true, session, orgId, userId, role } when authenticated
 *  - { ok: false, response } when not — response is a ready-made 401/403 NextResponse
 */
export type SessionGuard =
  | { ok: true; session: Session; orgId: string; userId: string; role: "ADMIN" | "ENGINEER" }
  | { ok: false; response: Response };

/**
 * Use in API route handlers. Returns a SessionGuard so the caller can early-return
 * the unauthorized response without having to know the JSON shape.
 *
 * Example:
 *   const guard = await requireSession(request);
 *   if (!guard.ok) return guard.response;
 *   // guard.orgId is now safe to use for query scoping
 */
export async function requireSession(_request: Request): Promise<SessionGuard> {
  const session = await getSession();
  if (!session?.user?.id) {
    return {
      ok: false,
      response: new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      ),
    };
  }
  return {
    ok: true,
    session,
    orgId: (session.user as { orgId?: string }).orgId ?? "",
    userId: session.user.id,
    role: ((session.user as { role?: "ADMIN" | "ENGINEER" }).role ?? "ENGINEER"),
  };
}

/**
 * Like requireSession but additionally enforces ADMIN role.
 * Use for sensitive operations like /api/seed, /api/releases/[id]/approve.
 */
export async function requireAdmin(request: Request): Promise<SessionGuard> {
  const guard = await requireSession(request);
  if (!guard.ok) return guard;
  if (guard.role !== "ADMIN") {
    return {
      ok: false,
      response: new Response(
        JSON.stringify({ error: "Forbidden: admin role required" }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      ),
    };
  }
  return guard;
}

/**
 * Secure ID generation. `Math.random()` is predictable and brute-forceable.
 * Use these helpers instead of inline Math.random() in any code path that
 * generates resource identifiers, tokens, or session IDs.
 */
export function secureId(prefix: string): string {
  // 9-char base36 from a UUIDv4 — ~46 bits of entropy, collision-resistant.
  return `${prefix}_${randomUUID().replace(/-/g, "").substring(0, 12)}`;
}

export function secureShortId(prefix: string, length = 6): string {
  return `${prefix}-${randomUUID().replace(/-/g, "").substring(0, length).toUpperCase()}`;
}

export function secureToken(bytes = 32): string {
  return randomBytes(bytes).toString("hex");
}
