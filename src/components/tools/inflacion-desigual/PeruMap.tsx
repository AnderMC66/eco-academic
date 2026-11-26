'use client';

import { useMemo, useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { interpolateRamp, SEQ_CYAN } from '@/lib/inflacion-desigual/colors';

const GEO_URL = '/geo/peru_departamental.geojson';

export interface DepartamentoValor {
  nombreGeo: string;
  nombre: string;
  valor: number; // inflación efectiva %
  oficial: number; // inflación oficial % (referencia)
}

interface PeruMapProps {
  datos: DepartamentoValor[];
  min: number;
  max: number;
  seleccionado: string | null;
  onSelect: (nombreGeo: string) => void;
}

export default function PeruMap({ datos, min, max, seleccionado, onSelect }: PeruMapProps) {
  const [hover, setHover] = useState<DepartamentoValor | null>(null);

  const byGeo = useMemo(() => {
    const m = new Map<string, DepartamentoValor>();
    for (const d of datos) m.set(d.nombreGeo, d);
    return m;
  }, [datos]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [-75.0, -9.2], scale: 1500 }}
        width={420}
        height={520}
        style={{ width: '100%', height: 'auto' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const nombreGeo = geo.properties.NOMBDEP as string;
              const d = byGeo.get(nombreGeo);
              const t = d ? (d.valor - min) / (max - min || 1) : 0;
              const fill = d ? interpolateRamp(SEQ_CYAN, t) : 'var(--surface-well)';
              const isSelected = seleccionado === nombreGeo;
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={d ? `${d.nombre}: inflación efectiva ${d.valor.toFixed(1)}%` : nombreGeo}
                  onMouseEnter={() => setHover(d ?? null)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(d ?? null)}
                  onBlur={() => setHover(null)}
                  onClick={() => onSelect(nombreGeo)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelect(nombreGeo);
                    }
                  }}
                  style={{
                    default: {
                      fill,
                      stroke: isSelected ? 'var(--brand)' : 'var(--background)',
                      strokeWidth: isSelected ? 1.75 : 0.75,
                      cursor: 'pointer',
                    },
                    hover: {
                      fill,
                      stroke: 'var(--brand)',
                      strokeWidth: 1.25,
                      cursor: 'pointer',
                    },
                    pressed: {
                      fill,
                      stroke: 'var(--brand)',
                      strokeWidth: 1.5,
                    },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {hover && (
        <div
          style={{
            pointerEvents: 'none',
            position: 'absolute',
            left: 8,
            top: 8,
            borderRadius: 'var(--radius)',
            border: '1px solid var(--border-hairline)',
            background: 'var(--surface-card)',
            padding: '8px 12px',
            fontSize: 13,
            boxShadow: 'var(--shadow-float)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{hover.nombre}</div>
          <div style={{ color: 'var(--text-muted)' }}>
            Inflación efectiva: <span style={{ fontFamily: 'var(--font-mono)' }}>{hover.valor.toFixed(1)}%</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-placeholder)' }}>
            Oficial (nacional): <span style={{ fontFamily: 'var(--font-mono)' }}>{hover.oficial.toFixed(1)}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
