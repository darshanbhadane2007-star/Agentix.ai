/**
 * Phone number validation in E.164 format.
 */

const E164_REGEX = /^\+[1-9]\d{7,14}$/;

export interface PhoneValidationResult {
  valid: boolean;
  normalized?: string;
  error?: string;
}

export function validatePhoneNumber(phone: string): PhoneValidationResult {
  if (!phone || typeof phone !== 'string') {
    return { valid: false, error: 'Phone number is required' };
  }

  const cleaned = phone.trim().replace(/\s+/g, '');

  if (!E164_REGEX.test(cleaned)) {
    return {
      valid: false,
      error: 'Invalid phone number. Must be in E.164 format (e.g. +919876543210)',
    };
  }

  return { valid: true, normalized: cleaned };
}
