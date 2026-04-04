"use server";

import { prisma } from "@/lib/db/prisma";
import { registerSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function registerAction(formData: FormData) {
  try {
    const raw = {
      name: formData.get("name") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      businessName: formData.get("businessName") as string,
      slug: formData.get("slug") as string,
    };

    const parsed = registerSchema.safeParse(raw);

    if (!parsed.success) {
      return { error: parsed.error.issues[0].message };
    }

    const { name, lastName, email, password, businessName, slug } = parsed.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return { error: "Ya existe una cuenta con ese email." };
    }

    const existingTenant = await prisma.tenant.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (existingTenant) {
      return { error: "Ese slug ya está en uso. Probá con otro." };
    }

    const hashedPassword = await hashPassword(password);

    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          lastName,
          email,
          password: hashedPassword,
        },
      });

      const tenant = await tx.tenant.create({
        data: {
          name: businessName,
          slug,
        },
      });

      await tx.tenantUser.create({
        data: {
          userId: user.id,
          tenantId: tenant.id,
          role: "ADMIN",
        },
      });
    });

    return { success: true };
  } catch (error) {
    console.error("Register error:", error);
    return { error: "Ocurrió un error inesperado. Intentá nuevamente." };
  }
}
