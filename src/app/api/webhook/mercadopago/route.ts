import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getPaymentProvider } from "@/lib/payments";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const provider = getPaymentProvider();
    const result = await provider.verifyWebhook(payload);

    if (!result) {
      return NextResponse.json({ error: "Invalid webhook" }, { status: 400 });
    }

    // Find the payment by externalId
    const payment = await prisma.payment.findFirst({
      where: { externalId: result.externalId },
      include: { booking: true },
    });

    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    if (result.status === "approved") {
      // Update payment status
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: "APPROVED",
          rawWebhookPayload: payload,
        },
      });

      // Update booking status
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: { status: "CONFIRMED" },
      });
    } else {
      await prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: "FAILED",
          rawWebhookPayload: payload,
        },
      });
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
