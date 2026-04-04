"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import {
  Calendar,
  LayoutDashboard,
  CalendarDays,
  Settings as SettingsIcon,
  Clock,
  CreditCard,
  Users,
  LogOut,
  Stethoscope,
  ExternalLink,
  UserRound,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/dashboard/bookings", label: "Turnos", icon: CalendarDays },
  { href: "/dashboard/services", label: "Servicios", icon: Stethoscope },
  { href: "/dashboard/availability", label: "Disponibilidad", icon: Clock },
  { href: "/dashboard/patients", label: "Pacientes", icon: UserRound },
  { href: "/dashboard/payments", label: "Pagos", icon: CreditCard },
  { href: "/dashboard/employees", label: "Equipo", icon: Users },
  { href: "/dashboard/settings", label: "Configuracion", icon: SettingsIcon },
];

interface DashboardSidebarProps {
  user: { name: string; email: string };
  tenant: { name: string; slug: string };
}

export function DashboardSidebar({ user, tenant }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="border-sidebar-border bg-sidebar hidden w-64 shrink-0 border-r md:block">
      <div className="flex h-full flex-col">
        <div className="border-sidebar-border flex items-center gap-2 border-b px-6 py-5">
          <Calendar className="text-sidebar-primary size-5" />
          <span className="text-sidebar-foreground text-lg font-bold">
            Booking App
          </span>
        </div>

        <div className="border-sidebar-border border-b px-6 py-4">
          <p className="text-sidebar-foreground text-sm font-medium">
            {tenant.name}
          </p>
          <Link
            href={`/${tenant.slug}`}
            target="_blank"
            className="text-muted-foreground hover:text-sidebar-foreground mt-1 flex items-center gap-1 text-xs"
          >
            {"Booking App.com/"}
            {tenant.slug}
            <ExternalLink className="size-3" />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <item.icon className="size-4" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-sidebar-border border-t p-4">
          <div className="mb-3 px-2">
            <p className="text-sidebar-foreground text-sm font-medium">
              {user.name}
            </p>
            <p className="text-muted-foreground text-xs">{user.email}</p>
          </div>
          <ModeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground w-full justify-start gap-2"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <LogOut className="size-4" />
            Cerrar sesion
          </Button>
        </div>
      </div>
    </aside>
  );
}
