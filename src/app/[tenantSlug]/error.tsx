"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TenantErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-destructive mb-2 text-3xl font-bold">
        ¡Ups! Ocurrió un error
      </h1>
      <p className="text-muted-foreground mb-4 max-w-md">
        Lo sentimos, algo salió mal al cargar la página del inquilino. Por
        favor, intenta nuevamente o vuelve al inicio.
      </p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => reset()}>
          Reintentar
        </Button>
        <Link href="/">
          <Button variant="default">Ir al inicio</Button>
        </Link>
      </div>
      <details
        className="bg-muted text-muted-foreground mt-6 w-full max-w-lg rounded p-4 text-left text-xs"
        open
      >
        <summary className="cursor-pointer font-semibold">
          Detalles técnicos
        </summary>
        <pre className="wrap-break-word whitespace-pre-wrap">
          {error?.message}
        </pre>
      </details>
    </div>
  );
}
