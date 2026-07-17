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
  const [bg, setBg] = React.useState('var(--glass-bg)');
  const [isHovered, setIsHovered] = React.useState(false);
  const divRef = React.useRef<HTMLDivElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || !hover) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setIsHovered(true);
        if (hover) {
          setBg('var(--surface-card-hover)');
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        if (hover) {
          setBg('var(--glass-bg)');
        }
        props.onMouseLeave?.(e);
      }}
      style={{
        position: 'relative',
        background: bg,
        backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--radius)',
        padding,
        transition: 'all var(--dur-base) var(--ease-spring)',
        transform: isHovered && hover ? 'translateY(-4px) scale(1.01)' : 'translateY(0) scale(1)',
        boxShadow: isHovered && hover ? 'var(--glow-cyan)' : 'var(--shadow-card)',
        cursor: hover ? 'pointer' : undefined,
        overflow: 'hidden',
        ...style,
      }}
      {...props}
    >
      {/* Spotlight Effect */}
      {hover && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(0,200,232,0.06), transparent 40%)`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {/* Subtle top gradient line for premium feel */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,200,232,0.5), transparent)', opacity: 0.6, zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
        {cornerAccent && (
          <div
            style={{
              position: 'absolute',
              top: -padding,
              right: -padding,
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
    </div>
  );
}
