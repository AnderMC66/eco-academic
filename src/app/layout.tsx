import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { TickerBar } from '@/components/layout/TickerBar';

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
      <body>
        <TickerBar />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
