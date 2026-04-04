"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, XCircle, UserX } from "lucide-react";
import {
  cancelBookingDashboardAction,
  markNoShowAction,
} from "@/app/(dashboard)/dashboard/actions";
import { useRouter } from "next/navigation";

export function BookingActions({ bookingId }: { bookingId: string }) {
  const router = useRouter();

  async function handleCancel() {
    await cancelBookingDashboardAction(bookingId);
    router.refresh();
  }

  async function handleNoShow() {
    await markNoShowAction(bookingId);
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="size-4" />
          <span className="sr-only">Acciones</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleCancel} className="text-destructive">
          <XCircle className="mr-2 size-4" />
          Cancelar turno
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleNoShow}>
          <UserX className="mr-2 size-4" />
          {"Marcar ausencia"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
