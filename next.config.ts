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
};

export default nextConfig;
