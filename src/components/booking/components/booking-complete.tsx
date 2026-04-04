import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Service } from "../booking-reducer";
import { Slot } from "../utils/filter-expired-slots";

interface BookingCompleteProps {
  selectedService: Service;
  selectedDate: Date;
  selectedSlot: Slot;
}

export function BookingComplete({
  selectedService,
  selectedDate,
  selectedSlot,
}: BookingCompleteProps) {
  return (
    <Card className="border-border border">
      <CardContent className="flex flex-col items-center px-8 py-12 text-center">
        <div className="bg-primary/10 flex h-16 w-16 items-center justify-center rounded-full">
          <Check className="text-primary h-8 w-8" />
        </div>
        <h2 className="text-card-foreground mt-6 text-xl font-bold">
          Turno confirmado!
        </h2>
        <p className="text-muted-foreground mt-2">
          Te enviamos un email con los detalles de tu turno.
        </p>
        <p className="text-muted-foreground mt-4 text-sm">
          <span className="text-foreground font-medium">
            {selectedService.name}
          </span>
          {" - "}
          {format(selectedDate, "d 'de' MMMM, yyyy", { locale: es })}
          {" a las "}
          {format(new Date(selectedSlot.startTime), "HH:mm")}
        </p>
      </CardContent>
    </Card>
  );
}
