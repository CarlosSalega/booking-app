import { Card, CardContent } from "@/components/ui/card";
import { UserX, MessageSquare, CalendarX, HelpCircle } from "lucide-react";

const painPoints = [
  {
    icon: UserX,
    title: "Pacientes que no se presentan",
    description:
      "Perdiendo tiempo y dinero con ausencias que se podrían haber evitado.",
  },
  {
    icon: MessageSquare,
    title: "Mensajes por WhatsApp a cualquier hora",
    description:
      "Tu teléfono no para y terminas organizando turnos a la medianoche.",
  },
  {
    icon: CalendarX,
    title: "Agenda desordenada",
    description: "Anotaciones en papel, superposiciones y confusión constante.",
  },
  {
    icon: HelpCircle,
    title: "Dudas sobre quién pagó",
    description: "No sabes quién pagó la seña y quién todavía debe.",
  },
];

export function PainPointsSection() {
  return (
    <section className="border-border bg-muted/50 border-t py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-foreground text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {"¿Te pasa esto?"}
          </h2>
          <p className="text-muted-foreground mt-4">
            {"Organiza todo en un solo lugar y automatiza lo repetitivo."}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {painPoints.map((point) => (
            <Card key={point.title} className="border-border bg-card border">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="bg-primary/10 flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <point.icon className="text-primary size-5" />
                </div>
                <div>
                  <h3 className="text-card-foreground font-semibold">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
