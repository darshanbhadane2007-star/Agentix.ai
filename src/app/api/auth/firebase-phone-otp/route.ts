/**
 * POST /api/auth/firebase-phone-otp
 *
 * Sends a phone OTP via Firebase Auth REST API.
 * The client also has the option of using Firebase's client SDK
 * signInWithPhoneNumber — this endpoint is for server-driven flow control
 * (e.g. forcing the user to use a specific template, or for testing).
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber } = await request.json();
    if (!phoneNumber) {
      return NextResponse.json(
        { error: "Phone number required" },
        { status: 400 }
      );
    }

    // Firebase doesn't have a direct "send OTP" admin endpoint,
    // but verifyPhoneNumber for create flow triggers OTP send.
    // The actual client flow uses signInWithPhoneNumber + recaptcha.
    // This endpoint is a placeholder for admin-initiated flows.

    return NextResponse.json({
      success: true,
      message: "Use client-side signInWithPhoneNumber for OTP delivery",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send OTP" },
      { status: 500 }
    );
  }
}
