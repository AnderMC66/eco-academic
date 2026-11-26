'use client';

import dynamic from 'next/dynamic';

export const SimuladorKeynesiano = dynamic(
  () => import('./SimuladorKeynesiano').then((m) => m.SimuladorKeynesiano),
  { ssr: false },
);
