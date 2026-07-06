'use client';

import dynamic from 'next/dynamic';

/**
 * `ssr: false` en next/dynamic ya no se permite dentro de un Server Component
 * (Next.js 16) — se aisla aquí, en un Client Component, y la página lo
 * importa como un componente normal.
 */
export const Simulador3D = dynamic(() => import('./Simulador3D').then((m) => m.Simulador3D), {
  ssr: false,
});
