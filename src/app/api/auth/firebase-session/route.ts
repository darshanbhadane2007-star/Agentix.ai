/**
 * POST /api/auth/firebase-session
 *
 * Exchanges a Firebase ID token (from client-side auth) for a server-verified
 * session. The client gets back user info + a NextAuth bridge token so it
 * can sign in via the credentials provider.
 *
 * Used by:
 * - Phone OTP sign-in (after signInWithPhoneNumber → confirmationResult.confirm)
 * - Google OAuth (after signInWithPopup)
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase-admin";
import { prisma } from "@/lib/db";
import { secureToken } from "@/lib/auth";

export const runtime = "nodejs";

interface FirebaseSessionRequest {
  idToken: string;
  phoneNumber?: string;
  email?: string;
  name?: string;
  image?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: FirebaseSessionRequest = await request.json();
    if (!body.idToken) {
      return NextResponse.json(
        { error: "Missing idToken" },
        { status: 400 }
      );
    }

    // Verify the Firebase ID token
    const decoded = await getAdminAuth().verifyIdToken(body.idToken);
    const firebaseUid = decoded.uid;
    const phone = body.phoneNumber || (decoded.phone_number as string) || "";
    const email = body.email || (decoded.email as string) || "";
    const name = body.name || (decoded.name as string) || "User";
    const image = body.image || (decoded.picture as string) || undefined;

    if (!phone && !email) {
      return NextResponse.json(
        { error: "Phone or email is required" },
        { status: 400 }
      );
    }

    // Find or create the default organization
    let org = await prisma.organization.findFirst({
      where: { slug: "agentix-users" },
    });
    if (!org) {
      org = await prisma.organization.create({
        data: { name: "Agentix Users", slug: "agentix-users" },
      });
    }

    // Find or create the user
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          phone ? { phoneNumber: phone } : undefined,
          email ? { email } : undefined,
        ].filter(Boolean) as Array<{ phoneNumber: string } | { email: string }>,
      },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          phoneNumber: phone || null,
          email: email || null,
          name,
          image: image || null,
          orgId: org.id,
          role: "ENGINEER",
        },
      });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Generate a bridge token for the NextAuth credentials provider
    const bridge = secureToken(16);

    const responseBody = JSON.stringify({
      success: true,
      bridge,
      user: {
        id: user.id,
        email: user.email,
        phoneNumber: user.phoneNumber,
        name: user.name,
        image: user.image,
        orgId: user.orgId,
        role: user.role,
      },
    });

    // Build the response with cookies via Headers to ensure they're forwarded
    // in all environments (NextResponse.json() + .cookies.set() may not forward
    // cookies reliably in Next.js 16+).
    const headers = new Headers({ "Content-Type": "application/json" });
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    headers.append("Set-Cookie", `otp_bridge=${bridge}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${5 * 60}${secure}`);
    headers.append("Set-Cookie", `firebase_bridge=${JSON.stringify({ userId: user.id, orgId: user.orgId, role: user.role, name: user.name, email: user.email, phoneNumber: user.phoneNumber, firebaseUid })}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${5 * 60}${secure}`);

    return new Response(responseBody, { status: 200, headers });
  } catch (error) {
    console.error("firebase-session error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to verify Firebase token",
      },
      { status: 401 }
    );
  }
}
