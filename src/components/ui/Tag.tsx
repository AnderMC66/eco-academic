import React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color de tinte en hex; fill/borde/texto se derivan de él. @default "#00C8E8" */
  color?: string;
  children?: React.ReactNode;
}

/**
 * Píldora mono en mayúsculas para categorías, escuelas de pensamiento y
 * tipos de herramienta.
 */
export function Tag({ color = '#00C8E8', children, style, ...props }: TagProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--font-mono)',
        fontSize: 9,
        letterSpacing: 'var(--tracking-tag)',
        textTransform: 'uppercase',
        color,
        background: color + '1A',
        border: `1px solid ${color}40`,
        padding: '3px 8px',
        borderRadius: 'var(--radius)',
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}
