import type {
  PaymentProvider,
  CheckoutData,
  CheckoutResult,
  WebhookPayload,
} from "./index";

function generateId(): string {
  return `mock_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export const mockMercadoPago: PaymentProvider = {
  async createCheckout(data: CheckoutData): Promise<CheckoutResult> {
    const externalId = generateId();
    const checkoutUrl = `/${data.tenantSlug}/booking/checkout?externalId=${externalId}&bookingId=${data.bookingId}&amount=${data.amount}`;

    return {
      checkoutUrl,
      externalId,
    };
  },

  async verifyWebhook(payload: unknown): Promise<WebhookPayload | null> {
    const data = payload as { externalId?: string; status?: string };

    if (!data?.externalId) {
      return null;
    }

    return {
      externalId: data.externalId,
      status: (data.status as "approved" | "failed") ?? "approved",
    };
  },
};
