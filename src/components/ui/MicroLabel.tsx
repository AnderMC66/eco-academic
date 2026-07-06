import React from 'react';

export interface MicroLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "slash" = marcador de sección cyan `// EYEBROW`; "plain" = caption muted. @default "slash" */
  variant?: 'slash' | 'plain';
  /** Override del color (default: cyan para slash, muted para plain). */
  color?: string;
  children?: React.ReactNode;
}

/**
 * Eyebrow/caption mono en mayúsculas. Usar `slash` sobre títulos de sección,
 * `plain` para captions de tarjetas de datos y metadata.
 */
export function MicroLabel({ variant = 'slash', color, children, style, ...props }: MicroLabelProps) {
  const isSlash = variant === 'slash';
  const resolved = color || (isSlash ? 'var(--brand)' : 'var(--text-muted)');
  return (
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: isSlash ? 10 : 9,
        letterSpacing: 'var(--tracking-label)',
        textTransform: 'uppercase',
        color: resolved,
        ...style,
      }}
      {...props}
    >
      {isSlash ? '// ' : ''}
      {children}
    </div>
  );
}
