'use client';

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Dibuja el acento cyan en la esquina superior derecha. @default false */
  cornerAccent?: boolean;
  /** Levanta el fondo en hover (para tarjetas clicables). @default false */
  hover?: boolean;
  /** Padding interno en px. @default 28 */
  padding?: number;
  children?: React.ReactNode;
}

/**
 * Superficie navy elevada con borde hairline cyan y radio 2px — el
 * contenedor base para paneles de datos, tarjetas de features y newsletters.
 */
export function Card({ cornerAccent = false, hover = false, padding = 28, children, style, ...props }: CardProps) {
  const [bg, setBg] = React.useState('var(--surface-card)');
  return (
    <div
      onMouseEnter={hover ? () => setBg('var(--surface-card-hover)') : undefined}
      onMouseLeave={hover ? () => setBg('var(--surface-card)') : undefined}
      style={{
        position: 'relative',
        background: bg,
        border: '1px solid var(--border-hairline)',
        borderRadius: 'var(--radius)',
        padding,
        transition: 'background var(--dur-base) var(--ease)',
        cursor: hover ? 'pointer' : undefined,
        ...style,
      }}
      {...props}
    >
      {cornerAccent && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 56,
            height: 56,
            borderTop: '2px solid var(--brand)',
            borderRight: '2px solid var(--brand)',
            borderRadius: '0 2px 0 0',
            pointerEvents: 'none',
          }}
        />
      )}
      {children}
    </div>
  );
}
