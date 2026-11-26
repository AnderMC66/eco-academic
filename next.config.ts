import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,

  // Los retratos de economistas del seed vienen de Wikimedia Commons. Sin
  // declarar el host, next/image rechaza la URL en tiempo de ejecución.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'upload.wikimedia.org' }],
  },

  // '/materias' está en el sitemap (prioridad 0.9) pero nunca existió como
  // página propia: el listado real vive en la sección #materias del home.
  async redirects() {
    return [{ source: '/materias', destination: '/#materias', permanent: true }];
  },

  // El proyecto no enviaba ninguna cabecera de seguridad. Estas son las que
  // no rompen nada en un sitio de contenido y cubren clickjacking, sniffing
  // de MIME, fuga de referrer y permisos de dispositivo que aquí no se usan.
  //
  // No se añade Content-Security-Policy: el sitio usa estilos inline por
  // todas partes (design system con `style={{}}`), así que una CSP útil
  // exigiría nonces en cada render y es un cambio bastante mayor.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
};

export default nextConfig;
