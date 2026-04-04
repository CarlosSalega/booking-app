"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Loader2 } from "lucide-react";

export default function MockCheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const externalId = searchParams.get("externalId");
  const bookingId = searchParams.get("bookingId");
  const amount = searchParams.get("amount");

  async function handlePay() {
    setLoading(true);

    // Simulate payment by calling the webhook
    await fetch("/api/webhook/mercadopago", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        externalId,
        status: "approved",
      }),
    });

    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <div className="bg-muted/30 flex min-h-screen items-center justify-center px-4">
        <Card className="border-border w-full max-w-md border">
          <CardContent className="flex flex-col items-center px-8 py-12 text-center">
            <div className="bg-primary/10 flex size-16 items-center justify-center rounded-full">
              <Check className="text-primary size-8" />
            </div>
            <h2 className="text-card-foreground mt-6 text-xl font-bold">
              {"Pago confirmado!"}
            </h2>
            <p className="text-muted-foreground mt-2">
              {"Tu turno fue confirmado exitosamente."}
            </p>
            <Button className="mt-6" onClick={() => router.push("/")}>
              Volver al inicio
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-muted/30 flex min-h-screen items-center justify-center px-4">
      <Card className="border-border w-full max-w-md border">
        <CardContent className="px-8 py-12 text-center">
          <h2 className="text-card-foreground text-xl font-bold">
            Pago de seña (Mock)
          </h2>
          <p className="text-muted-foreground mt-2">
            {"Este es un checkout simulado de MercadoPago."}
          </p>
          <div className="bg-muted mt-6 rounded-lg p-4">
            <p className="text-muted-foreground text-sm">Monto a pagar</p>
            <p className="text-foreground text-3xl font-bold">
              ${amount ? Number(amount).toLocaleString() : "0"}
            </p>
          </div>
          <Button
            className="mt-6 w-full gap-2"
            onClick={handlePay}
            disabled={loading}
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            Simular pago exitoso
          </Button>
          <p className="text-muted-foreground mt-3 text-xs">
            {"Booking ID: "}
            {bookingId}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
