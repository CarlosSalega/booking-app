import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";

const features = [
  "Agenda online 24/7",
  "Cobro de seña opcional",
  "Recordatorios automáticos",
  "Panel para administrar turnos",
  "Branding con tu logo",
  "Soporte por email",
];

export function PricingSection() {
  return (
    <section
      id="precio"
      className="border-border bg-muted/50 border-t py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-foreground text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {"Simple. Accesible. Sin sorpresas."}
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-md">
          <Card className="border-primary bg-card border-2">
            <CardHeader className="pt-8 pb-2 text-center">
              <p className="text-primary text-sm font-medium tracking-wide uppercase">
                Plan Profesional
              </p>
              <div className="mt-4">
                <p className="text-muted-foreground text-sm">30 dias gratis</p>
                <p className="text-card-foreground mt-1 text-4xl font-bold">
                  {"$5.000"}
                  <span className="text-muted-foreground text-base font-normal">
                    {" / mes"}
                  </span>
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {"Menos que una consulta por mes."}
                </p>
              </div>
            </CardHeader>
            <CardContent className="px-8 pt-6 pb-8">
              <ul className="space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="text-card-foreground flex items-center gap-3 text-sm"
                  >
                    <Check className="text-primary size-4 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="mt-8 block">
                <Button className="w-full" size="lg">
                  {"Regístrate gratis"}
                </Button>
              </Link>
              <p className="text-muted-foreground mt-3 text-center text-xs">
                {"Probalo sin compromiso. Si no te sirve, no pagas nada."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
