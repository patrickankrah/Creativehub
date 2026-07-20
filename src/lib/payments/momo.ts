/**
 * Mobile Money Integration for Ghana
 *
 * Supports: MTN MoMo, Telecel Cash, AirtelTigo Cash
 * Implementation uses Paystack as the aggregator for mobile money payments.
 * For direct MoMo API integration, replace with MTN MoMo Open API.
 */

import { initializeTransaction, verifyTransaction } from './paystack';

export type MoMoProvider = 'mtn' | 'telecel' | 'airteltigo';

export const MOMO_PROVIDERS: Record<MoMoProvider, { name: string; code: string; prefix: string[] }> = {
  mtn: { name: 'MTN Mobile Money', code: 'MTN', prefix: ['024', '025', '053', '054', '055', '059'] },
  telecel: { name: 'Telecel Cash', code: 'VOD', prefix: ['020', '050'] },
  airteltigo: { name: 'AirtelTigo Cash', code: 'ATL', prefix: ['026', '027', '056', '057'] },
};

export function detectProvider(phoneNumber: string): MoMoProvider | null {
  const cleaned = phoneNumber.replace(/\D/g, '').slice(-10);
  const prefix = cleaned.slice(0, 3);

  for (const [key, provider] of Object.entries(MOMO_PROVIDERS)) {
    if (provider.prefix.includes(prefix)) return key as MoMoProvider;
  }
  return null;
}

export function validatePhoneNumber(phoneNumber: string): { valid: boolean; formatted: string; provider: MoMoProvider | null } {
  const cleaned = phoneNumber.replace(/\D/g, '');
  let formatted = cleaned;

  if (cleaned.startsWith('233') && cleaned.length === 12) {
    formatted = '0' + cleaned.slice(3);
  } else if (cleaned.startsWith('+233') || cleaned.startsWith('00233')) {
    formatted = '0' + cleaned.replace(/^\+?0*233/, '');
  }

  const valid = /^0[2-5][0-9]{8}$/.test(formatted);
  const provider = valid ? detectProvider(formatted) : null;

  return { valid, formatted, provider };
}

export async function chargeMobileMoney(
  email: string,
  amount: number,
  phoneNumber: string,
  provider: MoMoProvider,
  orderId: string,
  callbackUrl: string,
) {
  const reference = `ch_momo_${orderId}_${Date.now()}`;

  const result = await initializeTransaction(email, amount, reference, callbackUrl, {
    payment_method: 'mobile_money',
    provider: MOMO_PROVIDERS[provider].name,
    phone_number: phoneNumber,
    order_id: orderId,
    custom_fields: [
      { display_name: 'Provider', variable_name: 'provider', value: MOMO_PROVIDERS[provider].name },
      { display_name: 'Phone', variable_name: 'phone', value: phoneNumber },
    ],
  });

  return {
    reference,
    authorizationUrl: result.authorization_url,
    accessCode: result.access_code,
  };
}

export async function verifyMoMoPayment(reference: string) {
  const result = await verifyTransaction(reference);
  return {
    success: result.status === 'success',
    amount: result.amount / 100,
    reference: result.reference,
    provider: result.metadata?.provider,
    paidAt: result.paid_at,
    channel: result.channel,
  };
}
