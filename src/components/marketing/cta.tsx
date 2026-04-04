import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="border-border bg-muted/50 border-t py-20 md:py-28">
      <div className="bg-accent mx-auto max-w-3xl rounded-lg px-6 py-12 text-center">
        <h2 className="text-foreground text-3xl font-bold tracking-tight text-balance md:text-4xl">
          {"Tu agenda llena empieza hoy"}
        </h2>
        <p className="text-foreground/70 mx-auto mt-4 max-w-md">
          {"Probalo 30 días gratis. Después, solo $5.000 por mes."}
        </p>
        <Link href="/register" className="mt-8 inline-block">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-10"
          >
            Empezar ahora
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
