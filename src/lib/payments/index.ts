import { createPaymentIntent } from './stripe';
import { initializeTransaction } from './paystack';
import { chargeMobileMoney, MoMoProvider, validatePhoneNumber } from './momo';

export type PaymentMethod = 'stripe' | 'paystack' | 'momo_mtn' | 'momo_telecel' | 'momo_airteltigo';

interface PaymentRequest {
  method: PaymentMethod;
  amount: number;
  currency?: string;
  email: string;
  orderId: string;
  callbackUrl: string;
  phoneNumber?: string;
  metadata?: Record<string, string>;
}

interface PaymentResult {
  success: boolean;
  reference: string;
  redirectUrl?: string;
  clientSecret?: string;
  error?: string;
}

export async function processPayment(request: PaymentRequest): Promise<PaymentResult> {
  const { method, amount, email, orderId, callbackUrl, phoneNumber, metadata } = request;

  try {
    switch (method) {
      case 'stripe': {
        const intent = await createPaymentIntent(amount, request.currency || 'usd', {
          orderId,
          ...metadata,
        });
        return {
          success: true,
          reference: intent.id,
          clientSecret: intent.client_secret || undefined,
        };
      }

      case 'paystack': {
        const reference = `ps_${orderId}_${Date.now()}`;
        const result = await initializeTransaction(email, amount, reference, callbackUrl, { orderId });
        return {
          success: true,
          reference,
          redirectUrl: result.authorization_url,
        };
      }

      case 'momo_mtn':
      case 'momo_telecel':
      case 'momo_airteltigo': {
        if (!phoneNumber) {
          return { success: false, reference: '', error: 'Phone number is required for mobile money' };
        }

        const provider = method.replace('momo_', '') as MoMoProvider;
        const { valid, formatted } = validatePhoneNumber(phoneNumber);

        if (!valid) {
          return { success: false, reference: '', error: 'Invalid phone number format' };
        }

        const result = await chargeMobileMoney(email, amount, formatted, provider, orderId, callbackUrl);
        return {
          success: true,
          reference: result.reference,
          redirectUrl: result.authorizationUrl,
        };
      }

      default:
        return { success: false, reference: '', error: 'Unsupported payment method' };
    }
  } catch (error: any) {
    return { success: false, reference: '', error: error.message || 'Payment processing failed' };
  }
}

export const PAYMENT_METHODS = [
  { id: 'stripe' as const, name: 'Card (Visa/Mastercard)', icon: '💳', description: 'Pay with credit or debit card' },
  { id: 'paystack' as const, name: 'Paystack', icon: '🏦', description: 'Pay via Paystack (card, bank, USSD)' },
  { id: 'momo_mtn' as const, name: 'MTN MoMo', icon: '📱', description: 'Pay with MTN Mobile Money' },
  { id: 'momo_telecel' as const, name: 'Telecel Cash', icon: '📱', description: 'Pay with Telecel Cash' },
  { id: 'momo_airteltigo' as const, name: 'AirtelTigo Cash', icon: '📱', description: 'Pay with AirtelTigo Cash' },
];

export const PLATFORM_FEE_PERCENT = 10; // 10% platform commission

export function calculateFees(amount: number) {
  const platformFee = amount * (PLATFORM_FEE_PERCENT / 100);
  const creatorEarnings = amount - platformFee;
  return { platformFee, creatorEarnings, total: amount };
}
