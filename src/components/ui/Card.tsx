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

  const handleMouseMove = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || !hover) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15; // Increased to 15 degrees
    const rotateY = ((x - centerX) / centerX) * 15;
    
    requestAnimationFrame(() => {
      if (divRef.current) {
        divRef.current.style.setProperty('--mouse-x', `${x}px`);
        divRef.current.style.setProperty('--mouse-y', `${y}px`);
        divRef.current.style.setProperty('--rotate-x', `${rotateX}deg`);
        divRef.current.style.setProperty('--rotate-y', `${rotateY}deg`);
      }
    });
  }, [hover]);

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
          requestAnimationFrame(() => {
            if (divRef.current) {
              divRef.current.style.setProperty('--rotate-x', '0deg');
              divRef.current.style.setProperty('--rotate-y', '0deg');
            }
          });
        }
        props.onMouseLeave?.(e);
      }}
      style={{
        position: 'relative',
        background: bg,
        backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)',
        border: isHovered && hover ? '1px solid var(--cyan-a30)' : '1px solid var(--glass-border)',
        borderRadius: 'var(--radius)',
        padding,
        transition: isHovered ? 'background var(--dur-base) ease, border var(--dur-base) ease, box-shadow var(--dur-base) ease' : 'all var(--dur-base) var(--ease-spring)',
        transform: isHovered && hover 
          ? `perspective(1000px) translateY(-4px) rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg))` 
          : 'perspective(1000px) translateY(0) rotateX(0deg) rotateY(0deg)',
        boxShadow: isHovered && hover ? 'var(--glow-cyan)' : 'var(--shadow-card)',
        cursor: hover ? 'pointer' : undefined,
        overflow: 'hidden',
        willChange: 'transform',
        ...style,
      }}
      {...props}
    >
      {/* Subtle background glow effect when hovered */}
      {hover && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.4s ease',
            background: 'linear-gradient(135deg, rgba(0, 200, 232, 0.03) 0%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}
      {/* Spotlight Effect */}
      {hover && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0,200,232,0.06), transparent 40%)`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {/* Subtle top gradient line for premium feel */}
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          height: 1, 
          background: isHovered && hover ? 'linear-gradient(90deg, transparent, var(--brand), transparent)' : 'linear-gradient(90deg, transparent, rgba(0,200,232,0.5), transparent)', 
          opacity: isHovered && hover ? 1 : 0.6, 
          transition: 'all var(--dur-base) ease',
          zIndex: 0 
        }} 
      />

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
