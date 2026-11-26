import { ImageResponse } from 'next/og';

/**
 * Imagen de Open Graph del sitio.
 *
 * `metadata.openGraph` declaraba `siteName` y `locale` pero ninguna imagen, y
 * en `public/` no había ninguna: cada vez que alguien compartía un enlace en
 * WhatsApp, X o LinkedIn salía una tarjeta en blanco. Al vivir en la raíz de
 * `app/`, Next la usa como imagen por defecto de todas las rutas que no
 * declaren la suya.
 *
 * Se genera con `next/og` en vez de subir un PNG para que el texto siga los
 * colores del design system sin mantener un binario aparte.
 */
export const alt = 'EconoAcadémica — Economía para principiantes, con datos reales del Perú';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050E1A',
          padding: 72,
          fontFamily: 'sans-serif',
        }}
      >
        {/* Franja superior: marca */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: '#00C8E8',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#050E1A" strokeWidth={2.5} strokeLinecap="round">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: 2, color: '#FFFFFF' }}>
            ECONO
            <span style={{ color: '#00C8E8' }}>ACADÉMICA</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}>
            Economía para principiantes
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: '#5B7A9A', lineHeight: 1.4 }}>
            Macro, micro, estadística y simuladores interactivos — con datos reales del BCRP.
          </div>
        </div>

        {/* Franja inferior: acento de marca */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', width: 120, height: 6, background: '#00C8E8', borderRadius: 3 }} />
          <div style={{ display: 'flex', width: 40, height: 6, background: '#F0A500', borderRadius: 3 }} />
          <div style={{ display: 'flex', marginLeft: 'auto', fontSize: 24, color: '#5B7A9A' }}>Perú</div>
        </div>
      </div>
    ),
    size,
  );
}
