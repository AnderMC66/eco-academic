# EconoAcadémica

Sitio educativo de economía construido con Next.js (App Router). Enseña economía desde cero — macroeconomía, microeconomía, estadística, matemáticas y economía política — con contenido enfocado en Perú (indicadores del BCRP, casos peruanos, economía regional) además de datos globales (World Bank).

## Stack

- **Next.js 16** (App Router) + **React 19** + TypeScript
- **Supabase** (Postgres + Auth) como backend de contenido, con arquitectura en capas (`domain` / `application` / `infrastructure`)
- **Chart.js**, **Recharts**, **d3-geo**, **react-simple-maps**, **three.js** para visualizaciones e ilustraciones 3D
- **Framer Motion** para animaciones
- **Playwright** para tests e2e
- Desplegado en **Vercel**, con un cron job diario (`/api/indicadores/sync`) para sincronizar indicadores económicos

## Estructura del proyecto

```
src/
  app/
    (public)/        # Páginas públicas: economía peruana, mundial, regional,
                      # economistas, pensamiento económico, materias, recursos,
                      # comparador de escuelas, calculadoras, simuladores
    api/              # API routes (casos-peru, comparador, economistas,
                      # indicadores, materias, pensamiento-economico, recursos, temas...)
    dashboard/        # Panel de administración de contenido (CRUD)
    login/            # Autenticación
  domain/             # Entidades, interfaces y enums (Clean Architecture)
  application/        # Casos de uso por módulo
  infrastructure/      # Implementaciones (Supabase, auth, persistencia)
  components/         # UI, layout, contenido y herramientas interactivas
  lib/                # Helpers (API client, caché, inflación/desigualdad, etc.)
supabase/             # Migraciones y seed de la base de datos
scripts/migrate/       # Scripts de extracción/generación de seed de contenido
```

## Getting Started

1. Instala dependencias:

```bash
npm install
```

2. Copia `.env.example` a `.env.local` y completa las credenciales de Supabase (URL, publishable key, service role key), `CRON_SECRET` y `NEXT_PUBLIC_SITE_URL`:

```bash
cp .env.example .env.local
```

3. Levanta el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el resultado.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | Lint con ESLint |
| `npm run typecheck` | Verificación de tipos con `tsc --noEmit` |
| `npm run test:e2e` | Tests end-to-end con Playwright |
| `npm run migrate:seed` | Genera el seed de contenido a partir de los datos extraídos |
| `npm run migrate:verify` | Verifica la integridad del seed generado |

## Base de datos

El esquema y las migraciones viven en `supabase/migrations`. El seed de contenido está en `supabase/seed.sql`. Usa la [CLI de Supabase](https://supabase.com/docs/guides/cli) para levantar la base localmente o aplicar migraciones:

```bash
supabase start
supabase db push
```

## Notas para agentes/contribuidores

Este proyecto usa una versión de Next.js con cambios respecto a lo habitual — revisa `node_modules/next/dist/docs/` y las notas de deprecación antes de escribir código nuevo (ver `AGENTS.md`).

## Deploy

El sitio está desplegado en [Vercel](https://vercel.com). El cron de sincronización de indicadores (`/api/indicadores/sync`) está configurado en `vercel.json` y corre diariamente a las 06:00 UTC.
