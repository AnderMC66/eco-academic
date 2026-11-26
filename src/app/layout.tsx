import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { SITE_URL } from '@/lib/site';
import { NetworkBackground } from '@/components/ui';

// Fuentes auto-hospedadas vía next/font: sin petición a Google en runtime,
// sin flash de texto sin estilo. tokens.css consume estas variables.
const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
});
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Economía para Principiantes',
    template: '%s · EconoAcadémica',
  },
  description:
    'Aprende Economía desde cero. Conceptos fundamentales explicados de forma simple: macroeconomía, microeconomía, estadística, matemáticas y economía política.',
  authors: [{ name: 'RACAPIA.MM', url: 'https://github.com/AnderMC66' }],
  creator: 'RACAPIA.MM',
  // La imagen la genera app/opengraph-image.tsx; Next la inyecta sola en
  // openGraph.images y twitter.images, para esta ruta y todas las que no
  // declaren la suya.
  openGraph: {
    siteName: 'EconoAcadémica',
    locale: 'es_PE',
    type: 'website',
  },
  // Sin `twitter`, X y el resto de clientes que leen esta familia de etiquetas
  // caían a una tarjeta pequeña sin imagen destacada.
  twitter: {
    card: 'summary_large_image',
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  themeColor: '#050E1A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <NetworkBackground />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
