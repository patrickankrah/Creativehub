import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-04-10',
  typescript: true,
});

export async function createPaymentIntent(amount: number, currency: string = 'usd', metadata?: Record<string, string>) {
  return stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Convert to cents
    currency,
    metadata,
    automatic_payment_methods: { enabled: true },
  });
}

export async function createCustomer(email: string, name: string) {
  return stripe.customers.create({ email, name });
}

export async function createConnectAccount(email: string, country: string = 'GH') {
  return stripe.accounts.create({
    type: 'express',
    email,
    country,
    capabilities: {
      transfers: { requested: true },
    },
  });
}

export async function createAccountLink(accountId: string, refreshUrl: string, returnUrl: string) {
  return stripe.accountLinks.create({
    account: accountId,
    refresh_url: refreshUrl,
    return_url: returnUrl,
    type: 'account_onboarding',
  });
}

export async function createTransfer(amount: number, destinationAccountId: string, currency: string = 'usd') {
  return stripe.transfers.create({
    amount: Math.round(amount * 100),
    currency,
    destination: destinationAccountId,
  });
}

export async function createPayout(accountId: string, amount: number, currency: string = 'usd') {
  return stripe.payouts.create(
    { amount: Math.round(amount * 100), currency },
    { stripeAccount: accountId }
  );
}

export function constructWebhookEvent(body: string | Buffer, signature: string) {
  return stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
}
