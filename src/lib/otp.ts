/**
 * OTP Service - Generate, store, hash, and verify OTPs.
 */
import { randomInt } from 'crypto';
import bcrypt from 'bcryptjs';
import { prisma } from './db';
import { logger } from './logger';

const OTP_LENGTH = 6;
const OTP_EXPIRY_MINUTES = parseInt(process.env.OTP_EXPIRY_MINUTES || '5', 10);
const MAX_OTP_ATTEMPTS = parseInt(process.env.MAX_OTP_ATTEMPTS || '5', 10);
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '10', 10);

/**
 * Generate a 6-digit OTP using a cryptographically secure RNG.
 */
export function generateOtp(): string {
  const min = Math.pow(10, OTP_LENGTH - 1);
  const max = Math.pow(10, OTP_LENGTH) - 1;
  return randomInt(min, max + 1).toString();
}

/**
 * Create and store a new OTP for a phone number.
 * Returns the plaintext OTP (to be sent via SMS).
 */
export async function createOtp(phoneNumber: string): Promise<string> {
  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, BCRYPT_ROUNDS);
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  // Invalidate any existing OTPs for this phone number
  await prisma.otpRequest.deleteMany({
    where: { phoneNumber, verified: false },
  });

  await prisma.otpRequest.create({
    data: {
      phoneNumber,
      otpHash,
      expiresAt,
    },
  });

  return otp;
}

/**
 * Verify an OTP for a phone number.
 * Throws an error on failure.
 */
export async function verifyOtp(
  phoneNumber: string,
  providedOtp: string
): Promise<void> {
  const otpRequest = await prisma.otpRequest.findFirst({
    where: {
      phoneNumber,
      verified: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!otpRequest) {
    throw new Error('No active OTP found. Please request a new one.');
  }

  if (otpRequest.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.otpRequest.delete({ where: { id: otpRequest.id } });
    throw new Error('Maximum verification attempts exceeded. Please request a new OTP.');
  }

  // Increment attempt count
  await prisma.otpRequest.update({
    where: { id: otpRequest.id },
    data: { attempts: otpRequest.attempts + 1 },
  });

  // Verify OTP
  const isValid = await bcrypt.compare(providedOtp, otpRequest.otpHash);

  if (!isValid) {
    const remaining = MAX_OTP_ATTEMPTS - otpRequest.attempts - 1;
    throw new Error(
      `Invalid OTP. ${remaining > 0 ? `${remaining} attempts remaining.` : 'No attempts remaining.'}`
    );
  }

  // Success - delete the OTP
  await prisma.otpRequest.delete({ where: { id: otpRequest.id } });
}

/**
 * Log OTP events for abuse monitoring.
 * Never logs the OTP value itself.
 */
export async function logOtpEvent(
  phoneNumber: string,
  eventType: 'request' | 'verify_success' | 'verify_fail' | 'expired',
  ipAddress?: string,
  userAgent?: string
): Promise<void> {
  try {
    await prisma.otpRequestLog.create({
      data: {
        phoneNumber,
        eventType,
        ipAddress,
        userAgent: userAgent?.substring(0, 500),
      },
    });
  } catch (error) {
    logger.error('Failed to log OTP event', {
      error: error instanceof Error ? error.message : 'unknown',
      eventType,
    });
  }
}

/**
 * Mask phone number for logging.
 */
export function maskPhoneNumber(phone: string): string {
  if (phone.length < 6) return '***';
  return phone.slice(0, 3) + 'X'.repeat(phone.length - 7) + phone.slice(-4);
}
