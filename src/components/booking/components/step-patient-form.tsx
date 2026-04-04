"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Service } from "../booking-reducer";
import { Slot } from "../utils/filter-expired-slots";

interface StepPatientFormProps {
  selectedService: Service;
  selectedDate: Date;
  selectedSlot: Slot;
  submitting: boolean;
  error: string | null;
  onBack: () => void;
  onSubmit: (data: PatientFormData) => void;
}

export interface PatientFormData {
  patientName: string;
  patientLastName: string;
  patientEmail: string;
  patientPhone: string;
}

export function StepPatientForm({
  selectedService,
  selectedDate,
  selectedSlot,
  submitting,
  error,
  onBack,
  onSubmit,
}: StepPatientFormProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      patientName: formData.get("patientName") as string,
      patientLastName: formData.get("patientLastName") as string,
      patientEmail: formData.get("patientEmail") as string,
      patientPhone: formData.get("patientPhone") as string,
    });
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-foreground text-lg font-semibold">Tus datos</h2>
      </div>

      <Card className="border-border border">
        <CardContent className="p-6">
          <div className="bg-muted/50 mb-6 rounded-lg p-4">
            <p className="text-foreground text-sm font-medium">
              {selectedService.name}
            </p>
            <p className="text-muted-foreground text-sm">
              {format(selectedDate, "EEEE d 'de' MMMM, yyyy", { locale: es })}
              {" - "}
              {format(new Date(selectedSlot.startTime), "HH:mm")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Nombre</Label>
                <Input id="patientName" name="patientName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientLastName">Apellido</Label>
                <Input id="patientLastName" name="patientLastName" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="patientEmail">Email</Label>
              <Input
                id="patientEmail"
                name="patientEmail"
                type="email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="patientPhone">Teléfono</Label>
              <Input
                id="patientPhone"
                name="patientPhone"
                type="tel"
                required
              />
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}

            <Button
              type="submit"
              className="w-full gap-2"
              disabled={submitting}
            >
              {submitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Check className="size-4" />
              )}
              {selectedService.requiresDeposit
                ? "Confirmar y pagar seña"
                : "Confirmar turno"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
