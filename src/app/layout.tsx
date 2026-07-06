import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Economía para Principiantes',
    template: '%s · EconoAcadémica',
  },
  description:
    'Aprende Economía desde cero. Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística, matemáticas y economía política.',
  openGraph: {
    siteName: 'EconoAcadémica',
    locale: 'es_PE',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
