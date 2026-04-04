"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";

export function MarketingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Calendar className="text-primary size-6" />
          <span className="text-foreground text-xl font-bold tracking-tight">
            Booking App
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#como-funciona"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            {"Cómo funciona"}
          </a>
          <a
            href="#precio"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Precio
          </a>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Iniciar sesión
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm">{"Empieza gratis"}</Button>
          </Link>
          <ModeToggle />
        </nav>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-border bg-background border-t px-6 pt-4 pb-6 md:hidden">
          <nav className="flex flex-col gap-4">
            <a
              href="#como-funciona"
              className="text-muted-foreground text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {"Cómo funciona"}
            </a>
            <a
              href="#precio"
              className="text-muted-foreground text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Precio
            </a>
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Iniciar sesion
              </Button>
            </Link>
            <Link href="/register" onClick={() => setMobileOpen(false)}>
              <Button className="w-full">{"Empeza gratis"}</Button>
            </Link>
            <ModeToggle />
          </nav>
        </div>
      )}
    </header>
  );
}
