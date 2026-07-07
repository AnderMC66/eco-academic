import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Economía para Principiantes',
    short_name: 'Economía',
    description:
      'Aprende economía desde cero: macro, micro, estadística, matemáticas y herramientas interactivas.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#050E1A',
    theme_color: '#00C8E8',
    lang: 'es',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
