/**
 * POST /api/auth/firebase-phone-otp
 *
 * Sends a phone OTP via Firebase Auth REST API.
 * The client also has the option of using Firebase's client SDK
 * signInWithPhoneNumber — this endpoint is for server-driven flow control
 * (e.g. forcing the user to use a specific template, or for testing).
 */

import { NextRequest, NextResponse } from "next/server";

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

    // Use Firebase Auth REST API to send phone OTP.
    // This endpoint triggers the OTP via SMS/voice to the given phone number.
    // Requires FIREBASE_API_KEY (or NEXT_PUBLIC_FIREBASE_API_KEY) env var.
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Firebase not configured" },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:sendVerificationCode?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber,
          recaptchaToken: "", // Empty means use default recaptcha config
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Firebase sendVerificationCode error:", data);
      return NextResponse.json(
        { error: data.error?.message || "Failed to send OTP" },
        { status: response.status }
      );
    }

    // data.sessionInfo is the verification ID the client uses with confirm()
    return NextResponse.json({
      success: true,
      sessionInfo: data.sessionInfo,
      message: "OTP sent. Enter the 6-digit code on the login page.",
    });
  } catch (error) {
    console.error("firebase-phone-otp error:", error);
    return NextResponse.json(
      { error: "Failed to send OTP" },
      { status: 500 }
    );
  }
}
