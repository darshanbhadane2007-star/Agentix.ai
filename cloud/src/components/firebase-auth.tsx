"use client";

/**
 * Firebase Auth Helpers — client-side wrappers for the login page.
 *
 * Two flows:
 * - Phone OTP: signInWithPhoneNumber + ConfirmationResult.confirm
 * - Google OAuth: signInWithPopup
 *
 * After success, send the ID token to /api/auth/firebase-session to
 * establish a server-side session, then sign in via NextAuth credentials
 * provider with the bridge token.
 */

import { signIn } from "next-auth/react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signInWithPopup,
  type ConfirmationResult,
} from "firebase/auth";
import { getFirebaseAuth, getGoogleProvider, isFirebaseConfigured } from "@/lib/firebase-client";

let recaptchaVerifier: RecaptchaVerifier | null = null;
let confirmationResult: ConfirmationResult | null = null;

function getRecaptchaVerifier(): RecaptchaVerifier {
  if (recaptchaVerifier) return recaptchaVerifier;
  recaptchaVerifier = new RecaptchaVerifier(
    getFirebaseAuth(),
    "recaptcha-container",
    {
      size: "invisible",
      callback: () => {
        // reCAPTCHA solved
      },
      "expired-callback": () => {
        recaptchaVerifier = null;
      },
    }
  );
  return recaptchaVerifier;
}

export function firebaseIsConfigured(): boolean {
  return isFirebaseConfigured();
}

export async function startPhoneOtp(phoneNumber: string): Promise<void> {
  const verifier = getRecaptchaVerifier();
  confirmationResult = await signInWithPhoneNumber(
    getFirebaseAuth(),
    phoneNumber,
    verifier
  );
}

export async function confirmPhoneOtp(code: string): Promise<{
  idToken: string;
  phoneNumber: string;
}> {
  if (!confirmationResult) {
    throw new Error("OTP not sent. Call startPhoneOtp first.");
  }
  const result = await confirmationResult.confirm(code);
  const idToken = await result.user.getIdToken();
  return {
    idToken,
    phoneNumber: result.user.phoneNumber || "",
  };
}

export async function signInWithGoogle(): Promise<{
  idToken: string;
  email: string;
  name: string;
  image: string;
}> {
  const result = await signInWithPopup(
    getFirebaseAuth(),
    getGoogleProvider()
  );
  const idToken = await result.user.getIdToken();
  return {
    idToken,
    email: result.user.email || "",
    name: result.user.displayName || "User",
    image: result.user.photoURL || "",
  };
}

export async function exchangeFirebaseToken(
  payload: {
    idToken: string;
    phoneNumber?: string;
    email?: string;
    name?: string;
    image?: string;
  },
  callbackUrl: string
): Promise<void> {
  // 1. Send ID token to backend to create/lookup the user and get a bridge
  const res = await fetch("/api/auth/firebase-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to establish server session");
  }

  const data = await res.json();

  // 2. Sign in to NextAuth via the credentials provider with the bridge
  const result = await signIn("credentials", {
    email: data.user.email || `phone:${data.user.phoneNumber}`,
    phoneNumber: data.user.phoneNumber,
    userId: data.user.id,
    orgId: data.user.orgId,
    role: data.user.role,
    name: data.user.name,
    bridge: data.bridge,
    redirect: false,
  });

  if (result?.error) {
    throw new Error("Failed to establish NextAuth session");
  }

  // 3. Navigate to the callback URL
  window.location.href = callbackUrl;
}

