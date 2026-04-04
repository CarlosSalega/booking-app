import { Settings, Share2, CalendarCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Settings,
    title: "Configurás tus horarios y servicios",
    description:
      "Definí los servicios que ofreces, sus precios y tu disponibilidad semanal.",
  },
  {
    number: "02",
    icon: Share2,
    title: "Compartís tu link personalizado",
    description:
      "Tu página de turnos tiene una URL única. Compartila por WhatsApp, Instagram o donde quieras.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Recibís turnos confirmados",
    description:
      "Tus pacientes reservan y pagan la seña online. Vos solo atendes.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-foreground text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {"Cómo funciona"}
          </h2>
          <p className="text-muted-foreground mt-4">
            {"Tres pasos y tu agenda está funcionando."}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-12 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="bg-primary/10 mx-auto flex size-14 items-center justify-center rounded-xl">
                <step.icon className="text-primary size-6" />
              </div>
              <p className="text-primary mt-4 text-xs font-bold tracking-widest uppercase">
                {"Paso"} {step.number}
              </p>
              <h3 className="text-foreground mt-2 text-lg font-semibold">
                {step.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
