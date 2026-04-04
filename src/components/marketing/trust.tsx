import { Smartphone, CreditCard, Mail } from "lucide-react";

const items = [
  {
    icon: CreditCard,
    label: "Pagos con MercadoPago",
  },
  {
    icon: Mail,
    label: "Recordatorios por email",
  },
  {
    icon: Smartphone,
    label: "Gestión desde celular o computadora",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-foreground text-2xl font-bold tracking-tight text-balance md:text-3xl">
            {"Diseñado para profesionales independientes en Argentina"}
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">Compatible con:</p>
          <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            {items.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="bg-primary/10 flex size-10 items-center justify-center rounded-lg">
                  <item.icon className="text-primary size-5" />
                </div>
                <span className="text-foreground text-sm font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
