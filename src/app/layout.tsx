import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Economía para Principiantes',
    template: '%s · EconoAcadémica',
  },
  description:
    'Aprende Economía desde cero. Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística, matemáticas y economía política.',
  authors: [{ name: 'RACAPIA.MM', url: 'https://github.com/rodrigocapiz67-tech' }],
  creator: 'RACAPIA.MM',
  openGraph: {
    siteName: 'EconoAcadémica',
    locale: 'es_PE',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#050E1A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
