import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-primary mb-6 text-sm font-medium tracking-wide">
            {"Sistema de turnos online"}
          </p>
          <h1 className="text-foreground text-4xl leading-tight font-bold tracking-tight text-balance md:text-6xl md:leading-tight">
            {"Llena tu agenda sin perseguir pacientes"}
          </h1>
          <p className="text-muted-foreground mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty">
            {"Sistema de turnos online "}
            <span className="text-primary">{"24/7"}</span>
            {
              " para profesionales independientes. Cobrá anticipos, reducí ausencias y organizá tu agenda en minutos."
            }
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button size="lg" className="gap-2 px-8">
                {"Empeza gratis por 30 dias"}
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <a href="#como-funciona">
              <Button variant="outline" size="lg" className="px-8">
                {"Ver como funciona"}
              </Button>
            </a>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            {"Sin tarjeta de crédito. Cancelas cuando quieras."}
          </p>
        </div>
      </div>
      <div className="bg-primary/5 pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl" />
    </section>
  );
}
