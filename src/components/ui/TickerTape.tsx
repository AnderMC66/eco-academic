import React from 'react';

export interface TickerItem {
  symbol: string;
  value: string;
  change: string;
  direction?: 'up' | 'down' | 'neutral';
}

export interface TickerTapeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Puntos de datos a desplazar. */
  items?: TickerItem[];
  /** Duración del loop completo en segundos (mayor = más lento). @default 45 */
  speed?: number;
}

const DIR_COLOR: Record<NonNullable<TickerItem['direction']>, string> = {
  up: 'var(--data-up)',
  down: 'var(--data-down)',
  neutral: 'var(--data-neutral)',
};

/**
 * Cinta de datos de mercado que corre en la parte superior del sitio.
 * Triplica los items y anima un marquee continuo.
 */
export function TickerTape({ items = [], speed = 45, style, ...props }: TickerTapeProps) {
  const tripled = [...items, ...items, ...items];

  return (
    <div
      style={{
        background: 'var(--surface-well)',
        borderBottom: '1px solid var(--border-hairline)',
        overflow: 'hidden',
        padding: '8px 0',
        userSelect: 'none',
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          display: 'flex',
          whiteSpace: 'nowrap',
          animation: `econo-ticker ${speed}s linear infinite`,
          willChange: 'transform',
        }}
      >
        {tripled.map((item, i) => (
          <span
            key={i}
            // Las copias 2.ª y 3.ª existen solo para el loop visual del
            // marquee; ocultarlas evita que un lector de pantalla repita
            // los mismos datos tres veces.
            aria-hidden={i >= items.length || undefined}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '0 20px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
            }}
          >
            <span style={{ color: 'var(--text-muted)' }}>{item.symbol}</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</span>
            <span style={{ color: DIR_COLOR[item.direction ?? 'neutral'] }}>{item.change}</span>
            <span style={{ color: 'var(--cyan-a18)', margin: '0 4px' }}>│</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes econo-ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-33.33%); } }`}</style>
    </div>
  );
}
