import type {
  PaymentProvider,
  CheckoutData,
  CheckoutResult,
  WebhookPayload,
} from "./index";

export const mercadoPago: PaymentProvider = {
  async createCheckout(_data: CheckoutData): Promise<CheckoutResult> {
    throw new Error(
      "MercadoPago integration not yet implemented. Use mock provider.",
    );
  },

  async verifyWebhook(_payload: unknown): Promise<WebhookPayload | null> {
    throw new Error("MercadoPago webhook verification not yet implemented.");
  },
};
