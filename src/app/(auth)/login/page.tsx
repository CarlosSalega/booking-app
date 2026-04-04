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

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    const result = await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirect: false,
    });

    if (result?.error) {
      setError("Email o contraseña incorrectos.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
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
              {"Bienvenido de vuelta"}
            </CardTitle>
            <CardDescription>
              {"Ingresa tus datos para acceder"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="ana@ejemplo.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{"Contraseña"}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="Tu contraseña"
                />
              </div>

              {error && <p className="text-destructive text-sm">{error}</p>}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Iniciar sesion
              </Button>
            </form>

            <p className="text-muted-foreground mt-6 text-center text-sm">
              {"No tenes cuenta?"}{" "}
              <Link
                href="/register"
                className="text-primary font-medium hover:underline"
              >
                {"Registrate gratis"}
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
