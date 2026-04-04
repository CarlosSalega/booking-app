"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, ArrowRight } from "lucide-react";
import { Service } from "../booking-reducer";

interface StepServiceProps {
  services: Service[];
  selectedService: Service | null;
  onSelect: (service: Service) => void;
  onNext: () => void;
}

export function StepService({
  services,
  selectedService,
  onSelect,
  onNext,
}: StepServiceProps) {
  return (
    <>
      <h2 className="text-foreground text-lg font-semibold">
        Elegí un servicio
      </h2>

      <div className="grid gap-4">
        {services.map((service) => (
          <Card
            key={service.id}
            className={`hover:border-primary/50 cursor-pointer border transition-colors ${
              selectedService?.id === service.id
                ? "border-primary bg-primary/5"
                : "border-border"
            }`}
            onClick={() => onSelect(service)}
          >
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <h3 className="text-card-foreground font-medium">
                  {service.name}
                </h3>
                {service.description && (
                  <p className="text-muted-foreground mt-1 text-sm">
                    {service.description}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-3">
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="size-3" />
                    {service.durationMinutes} min
                  </Badge>
                  {service.requiresDeposit && (
                    <Badge variant="outline">
                      Seña: ${service.depositAmount ?? 0}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-card-foreground text-lg font-bold">
                  ${service.price.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedService && (
        <Button onClick={onNext} className="gap-2">
          Siguiente
          <ArrowRight className="size-4" />
        </Button>
      )}
    </>
  );
}
