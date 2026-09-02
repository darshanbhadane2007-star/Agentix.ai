/**
 * POST /api/auth/verify-otp
 *
 * Verify OTP and create/login user, then issue NextAuth session.
 *
 * Rate limits:
 *  - 5 failed attempts per OTP session (enforced in otp service)
 */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyOtp, logOtpEvent, maskPhoneNumber } from "@/lib/otp";
import { validatePhoneNumber } from "@/lib/phone";
import { getClientIp } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber, otp } = body;

    // Validate phone number
    const validation = validatePhoneNumber(phoneNumber);
    if (!validation.valid || !validation.normalized) {
      return NextResponse.json(
        { error: "Bad Request", message: validation.error },
        { status: 400 }
      );
    }

    const normalizedPhone = validation.normalized;
    const ip = getClientIp(request);
    const userAgent = request.headers.get("user-agent") || undefined;

    // Verify OTP
    try {
      await verifyOtp(normalizedPhone, otp);
    } catch (error) {
      await logOtpEvent(normalizedPhone, "verify_fail", ip, userAgent);
      logger.warn("OTP verification failed", {
        phone: maskPhoneNumber(normalizedPhone),
        ip,
        error: error instanceof Error ? error.message : "unknown",
      });
      return NextResponse.json(
        { error: "Unauthorized", message: error instanceof Error ? error.message : "Invalid OTP" },
        { status: 401 }
      );
    }

    // Log success
    await logOtpEvent(normalizedPhone, "verify_success", ip, userAgent);

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { phoneNumber: normalizedPhone },
      include: { org: true },
    });

    if (!user) {
      // Find or create default organization
      let org = await prisma.organization.findFirst({
        where: { slug: "agentix-users" },
      });

      if (!org) {
        org = await prisma.organization.create({
          data: {
            name: "Agentix Users",
            slug: "agentix-users",
          },
        });
        logger.info("Created default organization for OTP users");
      }

      // Create new user
      user = await prisma.user.create({
        data: {
          phoneNumber: normalizedPhone,
          name: `User ${normalizedPhone.slice(-4)}`,
          role: "ENGINEER",
          orgId: org.id,
        },
        include: { org: true },
      });
      logger.info("New OTP user created", {
        userId: user.id,
        phone: maskPhoneNumber(normalizedPhone),
      });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    logger.info("OTP login successful", {
      userId: user.id,
      phone: maskPhoneNumber(normalizedPhone),
    });

    // Generate a one-time session token (5 min validity) for NextAuth credentials provider.
    // The client uses this token + user data to complete signIn.
    // SECURITY: This is a simple, time-limited session bridge; in production use
    // a signed JWT or a proper session store.
    const { secureToken } = await import("@/lib/auth");
    const sessionBridge = secureToken(16); // 32-char hex

    const responseBody = JSON.stringify({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        orgId: user.orgId,
        orgName: user.org.name,
      },
      // Client uses this to call signIn("credentials", ...) exactly once.
      bridge: sessionBridge,
    });

    // Build the response with the bridge token as an httpOnly cookie.
    // Set cookies via headers to ensure they're forwarded in all environments
    // (NextResponse.json() + .cookies.set() may not forward cookies in Next.js 16+).
    const headers = new Headers({
      "Content-Type": "application/json",
    });
    const isProduction = process.env.NODE_ENV === "production";
    const secureFlag = isProduction ? "; Secure" : "";
    const cookieValue = `otp_bridge=${sessionBridge}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${5 * 60}${secureFlag}`;
    headers.append("Set-Cookie", cookieValue);

    return new Response(responseBody, { status: 200, headers });
  } catch (error) {
    logger.error("Verify OTP error", {
      error: error instanceof Error ? error.message : "unknown",
    });
    return NextResponse.json(
      { error: "Internal Server Error", message: "Failed to verify OTP" },
      { status: 500 }
    );
  }
}
