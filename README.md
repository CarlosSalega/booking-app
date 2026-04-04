# booking-app

SaaS de reservas de turnos online multi-tenant. Cada negocio (tenant) tiene su propia página pública donde sus clientes pueden reservar turnos, elegir servicios, y pagar una seña si es requerido.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Base de datos:** SQLite vía Prisma + better-sqlite3
- **Auth:** NextAuth.js v4
- **Estilos:** Tailwind CSS v4 + shadcn/ui
- **Pagos:** MercadoPago
- **Testing:** Vitest + Testing Library
- **Package manager:** pnpm

## Estructura del proyecto

```
src/
├── app/
│   ├── (auth)/               # Login, registro, onboarding
│   ├── (dashboard)/          # Panel de administración del tenant
│   ├── [tenantSlug]/         # Página pública de reservas por tenant
│   │   ├── page.tsx
│   │   ├── error.tsx         # Error boundary para fallos de carga
│   │   └── booking/checkout/ # Redirección post-pago
│   ├── api/
│   │   ├── auth/             # NextAuth handler
│   │   ├── upload/           # Subida de archivos
│   │   └── webhook/          # Webhook de MercadoPago
│   └── mis-turnos/           # Historial de turnos del paciente
│
├── components/
│   ├── booking/              # Módulo self-contained de reservas
│   │   ├── components/       # Subcomponentes del flujo
│   │   │   ├── booking-complete.tsx
│   │   │   ├── slot-picker.tsx
│   │   │   ├── step-date-time.tsx
│   │   │   ├── step-patient-form.tsx
│   │   │   └── step-service.tsx
│   │   ├── hooks/
│   │   │   └── use-available-slots.ts
│   │   ├── utils/
│   │   │   ├── filter-expired-slots.ts
│   │   │   └── filter-expired-slots.test.ts
│   │   ├── booking-flow.tsx          # Orquestador principal
│   │   ├── booking-reducer.ts        # Estado con useReducer
│   │   ├── booking-reducer.test.ts
│   │   └── index.ts
│   ├── dashboard/            # Componentes del panel admin
│   ├── marketing/            # Landing page
│   └── ui/                   # Componentes base (shadcn)
│
└── lib/
    ├── auth/                 # Configuración de NextAuth y sesión
    ├── bookings/             # Lógica de negocio de turnos
    ├── cache/                # Queries cacheadas con unstable_cache
    │   ├── cache-tags.ts     # Tags centralizados para revalidación
    │   └── queries.ts        # getCachedServices, getCachedAvailability
    ├── db/                   # Cliente Prisma
    ├── email/                # Envío de emails
    ├── payments/             # Integración MercadoPago
    ├── storage/              # Subida de archivos
    └── tenants/              # Queries de tenants
```

## Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd booking-app

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env

# Generar cliente Prisma y correr migraciones
pnpm prisma migrate dev

# Seed de datos iniciales
pnpm db:seed

# Iniciar en desarrollo
pnpm dev
```

## Variables de entorno

```env
DATABASE_URL=""
NEXTAUTH_SECRET=""
NEXTAUTH_URL=""
MP_ACCESS_TOKEN=""
NEXT_PUBLIC_APP_URL=""
```

## Scripts

```bash
pnpm dev              # Servidor de desarrollo
pnpm build            # Build de producción
pnpm start            # Servidor de producción
pnpm lint             # ESLint
pnpm format           # Prettier
pnpm test             # Tests en modo watch
pnpm test:coverage    # Cobertura de tests
pnpm db:seed          # Seed de la base de datos
```

## Flujo de reserva

El flujo de reserva pública vive en `[tenantSlug]/page.tsx` y está dividido en tres pasos manejados por `BookingFlow`:

1. **Selección de servicio** — el cliente elige entre los servicios activos del tenant
2. **Fecha y horario** — calendario con días habilitados + grilla de slots disponibles
3. **Datos del paciente** — formulario de contacto y confirmación

Si el servicio requiere seña, al confirmar se redirige al checkout de MercadoPago. El estado del flujo está centralizado en `booking-reducer.ts` usando `useReducer`.

## Caché

`services` y `availability` se cachean por tenant usando `unstable_cache` de Next.js. El caché se invalida automáticamente cuando el admin modifica los datos desde el dashboard mediante `revalidateTag`.

```
Admin edita servicio
  → revalidateTag("services:<tenantId>")
    → próxima visita a /<tenantSlug> refetchea desde DB
```

## Testing

El proyecto usa Vitest con Testing Library. Los tests se ubican junto al código que testean (colocación).

```bash
pnpm test                  # modo watch
pnpm test:coverage         # reporte de cobertura en /coverage
```

Archivos testeados actualmente:

- `filter-expired-slots.test.ts` — lógica de filtrado de slots
- `booking-reducer.test.ts` — transiciones de estado del flujo de reserva

## Multi-tenancy

Cada tenant tiene un `slug` único que define su URL pública (`/<tenantSlug>`). La configuración de disponibilidad, servicios, branding y pagos es independiente por tenant y se gestiona desde el dashboard en `/dashboard`.
