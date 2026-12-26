/**
 * Pluggable Advance Payment Gateway Layer.
 * Supports Razorpay (Test Mode), UPI Intent Deep Link, and Stripe (Test Mode).
 * Swap the provider handler implementations here when live merchant keys are connected
 * through your secure backend payment endpoints.
 */

import { BRAND_CONTACT } from '../config/travelData';

export type PaymentGatewayId = 'razorpay' | 'upi' | 'stripe';

export interface PaymentRequest {
  bookingRef: string;
  amountINR: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  tripSummary: string;
  gateway: PaymentGatewayId;
  upiHandle?: string;
}

export interface PaymentResult {
  success: boolean;
  gateway: PaymentGatewayId;
  transactionId: string;
  mode: 'test' | 'upi-intent';
  timestamp: string;
  upiIntentUrl?: string;
  message: string;
}

export interface GatewayOption {
  id: PaymentGatewayId;
  name: string;
  subtitle: string;
  badge: string;
  processingNote: string;
}

export const PAYMENT_GATEWAYS: GatewayOption[] = [
  {
    id: 'upi',
    name: 'UPI Intent (GPay / PhonePe / Paytm)',
    subtitle: 'Instant zero-fee token payment link via UPI ID',
    badge: 'Recommended',
    processingNote: `Opens UPI intent to ${BRAND_CONTACT.upiId} or records test confirmation.`,
  },
  {
    id: 'razorpay',
    name: 'Razorpay Checkout (Test Mode)',
    subtitle: 'Cards, NetBanking, UPI & Wallets adapter',
    badge: 'Test Adapter',
    processingNote: 'Simulates Razorpay Order + Signature verification flow safely in test mode.',
  },
  {
    id: 'stripe',
    name: 'Stripe Payment Element (Test Mode)',
    subtitle: 'International cards for NRI & overseas pilgrims',
    badge: 'Test Adapter',
    processingNote: 'Simulates Stripe PaymentIntent confirmation in test mode for overseas bookings.',
  },
];

export function buildUpiIntentUrl(params: {
  amountINR: number;
  bookingRef: string;
  tripSummary: string;
}): string {
  const query = new URLSearchParams({
    pa: BRAND_CONTACT.upiId,
    pn: BRAND_CONTACT.brandName,
    am: String(params.amountINR),
    cu: 'INR',
    tn: `Advance ${params.bookingRef} ${params.tripSummary.slice(0, 32)}`,
  });
  return `upi://pay?${query.toString()}`;
}

export async function processAdvancePayment(req: PaymentRequest): Promise<PaymentResult> {
  // Simulate realistic network/gateway round-trip delay for the pluggable test adapter
  await new Promise((resolve) => setTimeout(resolve, 1100));

  const randomSuffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  const timestamp = new Date().toISOString();

  if (req.gateway === 'upi') {
    const upiIntentUrl = buildUpiIntentUrl({
      amountINR: req.amountINR,
      bookingRef: req.bookingRef,
      tripSummary: req.tripSummary,
    });
    return {
      success: true,
      gateway: 'upi',
      transactionId: `UPI-TEST-${randomSuffix}`,
      mode: 'upi-intent',
      timestamp,
      upiIntentUrl,
      message: 'UPI advance request generated & test receipt locked. Share transaction screenshot on WhatsApp for fastest cab dispatch.',
    };
  }

  if (req.gateway === 'razorpay') {
    return {
      success: true,
      gateway: 'razorpay',
      transactionId: `pay_rzp_test_${randomSuffix}`,
      mode: 'test',
      timestamp,
      message: 'Razorpay test-mode payment authorized cleanly. Plug live key_id & server order webhook to enable real capture.',
    };
  }

  return {
    success: true,
    gateway: 'stripe',
    transactionId: `pi_stripe_test_${randomSuffix}`,
    mode: 'test',
    timestamp,
    message: 'Stripe test-mode PaymentIntent succeeded. Connect server-side Stripe secret key when ready for live international cards.',
  };
}
