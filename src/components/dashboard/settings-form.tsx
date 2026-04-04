"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Save } from "lucide-react";
import {
  saveBrandingDashboardAction,
  savePaymentDashboardAction,
} from "@/app/(dashboard)/dashboard/actions";

interface SettingsFormProps {
  tenant: {
    slug: string;
    logoUrl: string;
    bannerUrl: string;
    primaryColor: string;
    secondaryColor: string;
    requiresDeposit: boolean;
  };
}

export function SettingsForm({ tenant }: SettingsFormProps) {
  const router = useRouter();
  const [brandingLoading, setBrandingLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [brandingError, setBrandingError] = useState<string | null>(null);
  const [brandingSaved, setBrandingSaved] = useState(false);
  const [paymentSaved, setPaymentSaved] = useState(false);
  const [requiresDeposit, setRequiresDeposit] = useState(
    tenant.requiresDeposit,
  );

  async function handleBrandingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBrandingLoading(true);
    setBrandingError(null);
    setBrandingSaved(false);
    const formData = new FormData(e.currentTarget);
    const result = await saveBrandingDashboardAction(formData);
    setBrandingLoading(false);
    if (result.error) {
      setBrandingError(result.error);
      return;
    }
    setBrandingSaved(true);
    router.refresh();
  }

  async function handlePaymentSave() {
    setPaymentLoading(true);
    setPaymentSaved(false);
    await savePaymentDashboardAction(requiresDeposit);
    setPaymentLoading(false);
    setPaymentSaved(true);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* Branding */}
      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Branding</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleBrandingSubmit} className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-muted-foreground text-sm">
                {"URL publica: Booking App.com/"}
                <span className="text-foreground font-medium">
                  {tenant.slug}
                </span>
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="logoUrl">URL del logo</Label>
              <Input
                id="logoUrl"
                name="logoUrl"
                defaultValue={tenant.logoUrl}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bannerUrl">URL del banner</Label>
              <Input
                id="bannerUrl"
                name="bannerUrl"
                defaultValue={tenant.bannerUrl}
                placeholder="https://..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Color principal</Label>
                <Input
                  id="primaryColor"
                  name="primaryColor"
                  type="color"
                  defaultValue={tenant.primaryColor}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Color secundario</Label>
                <Input
                  id="secondaryColor"
                  name="secondaryColor"
                  type="color"
                  defaultValue={tenant.secondaryColor}
                />
              </div>
            </div>
            {brandingError && (
              <p className="text-destructive text-sm">{brandingError}</p>
            )}
            {brandingSaved && (
              <p className="text-primary text-sm">
                Branding guardado correctamente.
              </p>
            )}
            <Button type="submit" className="gap-2" disabled={brandingLoading}>
              {brandingLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              Guardar branding
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-border flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="text-foreground font-medium">{"Cobrar seña"}</p>
                <p className="text-muted-foreground text-sm">
                  {
                    "Tus pacientes deben pagar una seña para confirmar el turno."
                  }
                </p>
              </div>
              <Switch
                checked={requiresDeposit}
                onCheckedChange={setRequiresDeposit}
              />
            </div>

            {requiresDeposit && (
              <div className="border-border bg-muted/50 rounded-lg border p-4">
                <p className="text-foreground text-sm font-medium">
                  MercadoPago (Mock)
                </p>
                <p className="text-muted-foreground mt-1 text-sm">
                  {"La integracion se activa automaticamente."}
                </p>
              </div>
            )}

            {paymentSaved && (
              <p className="text-primary text-sm">
                {"Configuracion de pagos guardada."}
              </p>
            )}
            <Button
              onClick={handlePaymentSave}
              className="gap-2"
              disabled={paymentLoading}
            >
              {paymentLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              Guardar pagos
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
