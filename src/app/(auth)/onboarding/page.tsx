"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import {
  createServiceAction,
  saveAvailabilityAction,
  saveBrandingAction,
  savePaymentSettingsAction,
  completeOnboardingAction,
} from "./actions";

const WEEKDAYS = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miercoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sabado" },
  { value: 0, label: "Domingo" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [availability, setAvailability] = useState(
    WEEKDAYS.slice(0, 5).map((weekday) => ({
      weekday: weekday.value,
      enabled: true,
      startTime: "09:00",
      endTime: "18:00",
    })),
  );

  const [requiresDeposit, setRequiresDeposit] = useState(false);

  async function handleServiceSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = await createServiceAction(formData);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setCurrentStep(2);
  }

  async function handleAvailabilitySubmit() {
    setLoading(true);
    setError(null);
    const enabledAvailabilitySlots = availability
      .filter((availabilitySlot) => availabilitySlot.enabled)
      .map(({ weekday, startTime, endTime }) => ({
        weekday,
        startTime,
        endTime,
      }));
    const result = await saveAvailabilityAction(enabledAvailabilitySlots);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setCurrentStep(3);
  }

  async function handleBrandingSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const result = await saveBrandingAction(formData);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setCurrentStep(4);
  }

  async function handlePaymentSubmit() {
    setLoading(true);
    setError(null);
    const result = await savePaymentSettingsAction(requiresDeposit);
    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }
    const completeResult = await completeOnboardingAction();
    setLoading(false);
    if (completeResult.error) {
      setError(completeResult.error);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center px-4 py-12">
      <div className="mb-8 flex items-center gap-2">
        <Calendar className="text-primary size-7" />
        <span className="text-foreground text-2xl font-bold">Booking App</span>
      </div>

      <div className="mb-8 flex items-center gap-2">
        {[1, 2, 3, 4].map((stepNumber) => (
          <div
            key={stepNumber}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              stepNumber === currentStep
                ? "bg-primary text-primary-foreground"
                : stepNumber < currentStep
                  ? "bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            {stepNumber < currentStep ? (
              <Check className="size-4" />
            ) : (
              stepNumber
            )}
          </div>
        ))}
      </div>

      <div className="w-full max-w-lg">
        {currentStep === 1 && (
          <Card className="border-border border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                {"Crea tu primer servicio"}
              </CardTitle>
              <CardDescription>
                {"Defini que servicio ofreces, cuanto dura y su precio."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleServiceSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre del servicio</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder={"Consulta dermatologica"}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="durationMinutes">
                      {"Duracion (minutos)"}
                    </Label>
                    <Input
                      id="durationMinutes"
                      name="durationMinutes"
                      type="number"
                      required
                      min={15}
                      defaultValue={30}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">{"Precio (centavos)"}</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      required
                      min={0}
                      defaultValue={5000}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Switch id="requiresDeposit" name="requiresDeposit" />
                  <Label htmlFor="requiresDeposit">{"Requiere seña"}</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="depositAmount">
                    {"Monto de seña (centavos)"}
                  </Label>
                  <Input
                    id="depositAmount"
                    name="depositAmount"
                    type="number"
                    min={0}
                    placeholder="Opcional"
                  />
                </div>
                {error && <p className="text-destructive text-sm">{error}</p>}
                <Button
                  type="submit"
                  className="w-full gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ArrowRight className="size-4" />
                  )}
                  Siguiente
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="border-border border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                {"Configura tu disponibilidad"}
              </CardTitle>
              <CardDescription>
                {"Elegí los dias y horarios en los que atendes."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {WEEKDAYS.map((weekday) => {
                  const availabilitySlot = availability.find(
                    (slot) => slot.weekday === weekday.value,
                  );
                  const isEnabled = availabilitySlot?.enabled ?? false;

                  return (
                    <div
                      key={weekday.value}
                      className="border-border flex items-center gap-4 rounded-lg border p-3"
                    >
                      <Switch
                        checked={isEnabled}
                        onCheckedChange={(isChecked) => {
                          setAvailability((previousAvailability) => {
                            const existingSlot = previousAvailability.find(
                              (slot) => slot.weekday === weekday.value,
                            );
                            if (existingSlot) {
                              return previousAvailability.map((slot) =>
                                slot.weekday === weekday.value
                                  ? { ...slot, enabled: isChecked }
                                  : slot,
                              );
                            }
                            return [
                              ...previousAvailability,
                              {
                                weekday: weekday.value,
                                enabled: isChecked,
                                startTime: "09:00",
                                endTime: "18:00",
                              },
                            ];
                          });
                        }}
                      />
                      <span className="text-foreground w-24 text-sm font-medium">
                        {weekday.label}
                      </span>
                      {isEnabled && (
                        <div className="flex items-center gap-2">
                          <Input
                            type="time"
                            className="w-28"
                            value={availabilitySlot?.startTime ?? "09:00"}
                            onChange={(e) =>
                              setAvailability((previousAvailability) =>
                                previousAvailability.map((slot) =>
                                  slot.weekday === weekday.value
                                    ? { ...slot, startTime: e.target.value }
                                    : slot,
                                ),
                              )
                            }
                          />
                          <span className="text-muted-foreground">a</span>
                          <Input
                            type="time"
                            className="w-28"
                            value={availabilitySlot?.endTime ?? "18:00"}
                            onChange={(e) =>
                              setAvailability((previousAvailability) =>
                                previousAvailability.map((slot) =>
                                  slot.weekday === weekday.value
                                    ? { ...slot, endTime: e.target.value }
                                    : slot,
                                ),
                              )
                            }
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {error && (
                <p className="text-destructive mt-4 text-sm">{error}</p>
              )}
              <div className="mt-6 flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {"Atras"}
                </Button>
                <Button
                  onClick={handleAvailabilitySubmit}
                  className="flex-1 gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ArrowRight className="size-4" />
                  )}
                  Siguiente
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 3 && (
          <Card className="border-border border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                {"Personaliza tu pagina"}
              </CardTitle>
              <CardDescription>
                {
                  "Agrega tu logo y colores para que tus pacientes te reconozcan."
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBrandingSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="logoUrl">URL del logo</Label>
                  <Input
                    id="logoUrl"
                    name="logoUrl"
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bannerUrl">URL del banner</Label>
                  <Input
                    id="bannerUrl"
                    name="bannerUrl"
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
                      defaultValue="#0d9488"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondaryColor">Color secundario</Label>
                    <Input
                      id="secondaryColor"
                      name="secondaryColor"
                      type="color"
                      defaultValue="#f0fdfa"
                    />
                  </div>
                </div>
                {error && <p className="text-destructive text-sm">{error}</p>}
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                    className="gap-2"
                  >
                    <ArrowLeft className="size-4" />
                    {"Atras"}
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 gap-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <ArrowRight className="size-4" />
                    )}
                    Siguiente
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {currentStep === 4 && (
          <Card className="border-border border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                {"Configuracion de pagos"}
              </CardTitle>
              <CardDescription>
                {"Defini si queres cobrar seña para confirmar los turnos."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="border-border flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-foreground font-medium">
                      {"Cobrar seña"}
                    </p>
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
                      MercadoPago
                    </p>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {
                        "La integracion con MercadoPago se activara automaticamente."
                      }
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3"
                      disabled
                    >
                      Conectar MercadoPago
                    </Button>
                  </div>
                )}

                {error && <p className="text-destructive text-sm">{error}</p>}

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(3)}
                    className="gap-2"
                  >
                    <ArrowLeft className="size-4" />
                    {"Atras"}
                  </Button>
                  <Button
                    onClick={handlePaymentSubmit}
                    className="flex-1 gap-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Check className="size-4" />
                    )}
                    {"Finalizar configuracion"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
