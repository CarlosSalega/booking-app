export interface CheckoutData {
  bookingId: string;
  amount: number;
  description: string;
  tenantSlug: string;
}

export interface CheckoutResult {
  checkoutUrl: string;
  externalId: string;
}

export interface WebhookPayload {
  externalId: string;
  status: "approved" | "failed";
}

export interface PaymentProvider {
  createCheckout(data: CheckoutData): Promise<CheckoutResult>;
  verifyWebhook(payload: unknown): Promise<WebhookPayload | null>;
}

import { mockMercadoPago } from "./mock";

export function getPaymentProvider(): PaymentProvider {
  return mockMercadoPago;
}
