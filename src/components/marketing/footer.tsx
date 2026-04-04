import Link from "next/link";
import { Calendar } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="border-border bg-background border-t py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Calendar className="text-primary size-5" />
          <span className="text-foreground text-lg font-bold">Booking App</span>
        </Link>
        <p className="text-muted-foreground text-sm">
          {"2026 Booking App. Todos los derechos reservados."}
        </p>
      </div>
    </footer>
  );
}
