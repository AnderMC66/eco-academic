'use client';

import dynamic from 'next/dynamic';

/**
 * El fondo se monta en el layout raíz, así que sin esta indirección three.js
 * entraba en el bundle de TODAS las rutas del sitio (incluidas /login y el
 * dashboard) para dibujar un adorno. Con `ssr: false` el chunk se pide solo en
 * el cliente y después de la hidratación.
 *
 * `ssr: false` en next/dynamic ya no se permite dentro de un Server Component
 * (Next.js 16) — de ahí que esto sea un Client Component aparte.
 */
export const NetworkBackground = dynamic(
  () => import('./NetworkBackground').then((m) => m.NetworkBackground),
  { ssr: false },
);
