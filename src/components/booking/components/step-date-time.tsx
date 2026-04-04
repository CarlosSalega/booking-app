"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Slot } from "../utils/filter-expired-slots";
import { SlotPicker } from "./slot-picker";

interface StepDateTimeProps {
  enabledWeekdays: number[];
  selectedDate: Date | undefined;
  slots: Slot[];
  loadingSlots: boolean;
  slotsError: string | null;
  selectedSlot: Slot | null;
  onDateSelect: (date: Date) => void;
  onSlotSelect: (slot: Slot) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepDateTime({
  enabledWeekdays,
  selectedDate,
  slots,
  loadingSlots,
  slotsError,
  selectedSlot,
  onDateSelect,
  onSlotSelect,
  onBack,
  onNext,
}: StepDateTimeProps) {
  function handleCalendarSelect(date: Date | undefined) {
    if (!date) return;
    onDateSelect(date);
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="size-4" />
        </Button>
        <h2 className="text-foreground text-lg font-semibold">
          Elegí fecha y horario
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border border">
          <CardContent className="m-auto p-4">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleCalendarSelect}
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const d = new Date(date);
                d.setHours(0, 0, 0, 0);
                return d < today || !enabledWeekdays.includes(d.getDay());
              }}
              className="rounded-md"
            />
          </CardContent>
        </Card>

        <Card className="border-border border">
          <CardHeader className="pb-3">
            <CardTitle className="text-card-foreground text-sm">
              {selectedDate
                ? format(selectedDate, "EEEE d 'de' MMMM", { locale: es })
                : "Seleccioná una fecha"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SlotPicker
              slots={slots}
              loading={loadingSlots}
              error={slotsError}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              onSelect={onSlotSelect}
            />
          </CardContent>
        </Card>
      </div>

      {selectedSlot && (
        <Button onClick={onNext} className="gap-2">
          Siguiente
          <ArrowRight className="size-4" />
        </Button>
      )}
    </>
  );
}
