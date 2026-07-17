import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // '/materias' está en el sitemap (prioridad 0.9) pero nunca existió como
  // página propia: el listado real vive en la sección #materias del home.
  async redirects() {
    return [{ source: '/materias', destination: '/#materias', permanent: true }];
  },
};

export default nextConfig;
