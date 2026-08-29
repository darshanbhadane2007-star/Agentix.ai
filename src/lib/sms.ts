/**
 * SMS Service - Sends OTP via SMS using Twilio Verify API.
 */

export interface SmsProvider {
  sendOtp(phoneNumber: string, otp: string): Promise<void>;
}

/**
 * Mock SMS provider for development.
 * Logs OTP to console instead of sending SMS.
 */
class MockSmsProvider implements SmsProvider {
  name = 'mock';

  async sendOtp(phoneNumber: string, otp: string): Promise<void> {
    console.log('====================================');
    console.log('       MOCK SMS (Development)        ');
    console.log('====================================');
    console.log(`To: ${phoneNumber}`);
    console.log(`OTP: ${otp}`);
    console.log('====================================');
  }
}

/**
 * Twilio Verify SMS provider.
 */
class TwilioSmsProvider implements SmsProvider {
  name = 'twilio';

  async sendOtp(phoneNumber: string, _otp: string): Promise<void> {
    const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID } = process.env;

    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_VERIFY_SERVICE_SID) {
      throw new Error('Twilio credentials not configured');
    }

    const url = `https://verify.twilio.com/v2/Services/${TWILIO_VERIFY_SERVICE_SID}/Verifications`;
    const body = new URLSearchParams({
      To: phoneNumber,
      Channel: 'sms',
    });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64')}`,
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Twilio API error: ${error}`);
    }
  }
}

// Export the appropriate provider based on environment
const useMockSms = process.env.USE_MOCK_SMS === 'true';

export const smsService: SmsProvider = useMockSms ? new MockSmsProvider() : new TwilioSmsProvider();
