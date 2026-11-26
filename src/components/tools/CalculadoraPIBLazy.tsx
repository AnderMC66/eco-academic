'use client';

import dynamic from 'next/dynamic';

/**
 * `registry.ts` lo importa un Server Component, así que todo lo que aparezca
 * en el registro entra en el bundle de `/materias/[slug]` aunque el tema que
 * se esté viendo no tenga herramienta. Esta calculadora arrastra chart.js;
 * cargarla bajo demanda saca esa dependencia de las páginas que no la usan.
 */
export const CalculadoraPIB = dynamic(
  () => import('./CalculadoraPIB').then((m) => m.CalculadoraPIB),
  { ssr: false },
);
