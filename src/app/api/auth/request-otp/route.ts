/**
 * POST /api/auth/request-otp
 *
 * Request an OTP to be sent via SMS.
 *
 * Rate limits:
 *  - 3 requests per phone number per 10 minutes
 *  - 5 requests per IP per hour
 */
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { smsService } from "@/lib/sms";
import { createOtp, logOtpEvent, maskPhoneNumber } from "@/lib/otp";
import { validatePhoneNumber } from "@/lib/phone";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

const OTP_EXPIRY_MINUTES = parseInt(process.env.OTP_EXPIRY_MINUTES || "5", 10);
const RATE_LIMIT_PHONE_MAX = parseInt(process.env.RATE_LIMIT_PHONE_MAX || "3", 10);
const RATE_LIMIT_PHONE_WINDOW = parseInt(process.env.RATE_LIMIT_PHONE_WINDOW_MINUTES || "10", 10) * 60 * 1000;
const RATE_LIMIT_IP_MAX = parseInt(process.env.RATE_LIMIT_IP_MAX || "5", 10);
const RATE_LIMIT_IP_WINDOW = parseInt(process.env.RATE_LIMIT_IP_WINDOW_MINUTES || "60", 10) * 60 * 1000;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phoneNumber } = body;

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

    // Rate limit by phone
    const phoneLimited = checkRateLimit(
      `otp_phone:${normalizedPhone}`,
      RATE_LIMIT_PHONE_MAX,
      RATE_LIMIT_PHONE_WINDOW
    );
    if (phoneLimited) {
      logger.warn("OTP request rate limited by phone", { phone: maskPhoneNumber(normalizedPhone) });
      return NextResponse.json(
        { error: "Too Many Requests", message: "Too many OTP requests for this phone number" },
        { status: 429 }
      );
    }

    // Rate limit by IP
    const ipLimited = checkRateLimit(
      `otp_ip:${ip}`,
      RATE_LIMIT_IP_MAX,
      RATE_LIMIT_IP_WINDOW
    );
    if (ipLimited) {
      logger.warn("OTP request rate limited by IP", { ip });
      return NextResponse.json(
        { error: "Too Many Requests", message: "Too many requests from this IP" },
        { status: 429 }
      );
    }

    // Generate and send OTP
    const otp = await createOtp(normalizedPhone);
    await smsService.sendOtp(normalizedPhone, otp);

    // Log event (no OTP value)
    await logOtpEvent(normalizedPhone, "request", ip, userAgent);

    logger.info("OTP requested", { phone: maskPhoneNumber(normalizedPhone), ip });

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
      expiresIn: OTP_EXPIRY_MINUTES * 60,
    });
  } catch (error) {
    logger.error("Request OTP error", { error: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json(
      { error: "Internal Server Error", message: "Failed to send OTP" },
      { status: 500 }
    );
  }
}
