const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY!;
const PAYSTACK_BASE = 'https://api.paystack.co';

async function paystackRequest(endpoint: string, method: string = 'GET', body?: Record<string, unknown>) {
  const res = await fetch(`${PAYSTACK_BASE}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET}`,
      'Content-Type': 'application/json',
    },
    ...(body && { body: JSON.stringify(body) }),
  });

  const data = await res.json();
  if (!data.status) throw new Error(data.message || 'Paystack request failed');
  return data.data;
}

export async function initializeTransaction(email: string, amount: number, reference: string, callbackUrl: string, metadata?: Record<string, unknown>) {
  return paystackRequest('/transaction/initialize', 'POST', {
    email,
    amount: Math.round(amount * 100), // Kobo/pesewa
    reference,
    callback_url: callbackUrl,
    currency: 'GHS',
    metadata,
  });
}

export async function verifyTransaction(reference: string) {
  return paystackRequest(`/transaction/verify/${reference}`);
}

export async function createTransferRecipient(name: string, accountNumber: string, bankCode: string) {
  return paystackRequest('/transferrecipient', 'POST', {
    type: 'mobile_money',
    name,
    account_number: accountNumber,
    bank_code: bankCode,
    currency: 'GHS',
  });
}

export async function initiateTransfer(amount: number, recipientCode: string, reason: string, reference: string) {
  return paystackRequest('/transfer', 'POST', {
    source: 'balance',
    amount: Math.round(amount * 100),
    recipient: recipientCode,
    reason,
    reference,
    currency: 'GHS',
  });
}

export async function listBanks() {
  return paystackRequest('/bank?currency=GHS&type=mobile_money');
}

export function verifyWebhookSignature(body: string, signature: string): boolean {
  const crypto = require('crypto');
  const hash = crypto.createHmac('sha512', PAYSTACK_SECRET).update(body).digest('hex');
  return hash === signature;
}
