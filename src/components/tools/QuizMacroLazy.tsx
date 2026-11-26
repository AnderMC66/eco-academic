'use client';

import dynamic from 'next/dynamic';

/**
 * Igual que el resto de herramientas del registro: se carga solo cuando el
 * tema abierto realmente la usa, en vez de viajar en el bundle de todas las
 * páginas de materia.
 */
export const QuizMacro = dynamic(() => import('./QuizMacro').then((m) => m.QuizMacro), {
  ssr: false,
});
