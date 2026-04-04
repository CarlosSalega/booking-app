"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Loader2 } from "lucide-react";
import { registerAction } from "./actions";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const result = await registerAction(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    const signInResult = await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirect: false,
    });

    if (signInResult?.ok) {
      router.push("/onboarding");
    } else {
      router.push("/login");
    }
  }

  return (
    <div className="bg-muted/30 flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <Calendar className="text-primary h-7 w-7" />
            <span className="text-foreground text-2xl font-bold">
              Booking App
            </span>
          </Link>
        </div>

        <Card className="border-border border">
          <CardHeader className="text-center">
            <CardTitle className="text-card-foreground text-xl">
              {"Crea tu cuenta"}
            </CardTitle>
            <CardDescription>
              {"Empeza a recibir turnos en minutos"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" name="name" required placeholder="Ana" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    required
                    placeholder="Gómez"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="ana@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{"Contraseña"}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  placeholder={"Minimo 6 caracteres"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessName">Nombre del negocio</Label>
                <Input
                  id="businessName"
                  name="businessName"
                  required
                  placeholder={"Consultorio Dra. Gómez"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">URL personalizada</Label>
                <div className="flex items-center gap-0">
                  <span className="border-input bg-muted text-muted-foreground rounded-l-md border border-r-0 px-3 py-2 text-sm">
                    Booking App.com/
                  </span>
                  <Input
                    id="slug"
                    name="slug"
                    required
                    className="rounded-l-none"
                    placeholder="dragomez"
                    pattern="[a-z0-9-]+"
                  />
                </div>
              </div>

              {error && <p className="text-destructive text-sm">{error}</p>}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 size-4 animate-spin" />}
                {"Crear cuenta"}
              </Button>
            </form>

            <p className="text-muted-foreground mt-6 text-center text-sm">
              {"Ya tenes cuenta?"}{" "}
              <Link
                href="/login"
                className="text-primary font-medium hover:underline"
              >
                {"Inicia sesion"}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
