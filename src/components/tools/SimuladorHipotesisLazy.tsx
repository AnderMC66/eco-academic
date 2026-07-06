'use client';

import dynamic from 'next/dynamic';

/**
 * `ssr: false` en next/dynamic ya no se permite dentro de un Server Component
 * (Next.js 16) — se aisla aquí, en un Client Component, y la página lo
 * importa como un componente normal.
 */
export const SimuladorHipotesis = dynamic(
  () => import('./SimuladorHipotesis').then((m) => m.SimuladorHipotesis),
  { ssr: false },
);
