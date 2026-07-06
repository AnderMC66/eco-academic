import React from 'react';

export interface StatBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Caption mono en mayúsculas sobre el valor. */
  label?: string;
  /** La cifra principal (Playfair). */
  value?: React.ReactNode;
  /** Línea de cambio/delta bajo el valor. */
  change?: React.ReactNode;
  /** Colorea la línea de cambio. @default "neutral" */
  direction?: 'up' | 'down' | 'neutral';
  /** Override del color del valor (p.ej. acento ámbar). */
  valueColor?: string;
  /** Tamaño del valor. @default "md" */
  size?: 'sm' | 'md' | 'lg';
}

const DIR_COLOR: Record<NonNullable<StatBlockProps['direction']>, string> = {
  up: 'var(--data-up)',
  down: 'var(--data-down)',
  neutral: 'var(--data-neutral)',
};

const VALUE_SIZE: Record<NonNullable<StatBlockProps['size']>, number> = { sm: 18, md: 24, lg: 28 };

/**
 * Lectura de dato financiero: caption mono + valor grande Playfair + línea
 * de cambio coloreada.
 */
export function StatBlock({
  label,
  value,
  change,
  direction = 'neutral',
  valueColor,
  size = 'md',
  style,
  ...props
}: StatBlockProps) {
  return (
    <div style={style} {...props}>
      {label && (
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--text-muted)',
            letterSpacing: 'var(--tracking-tag)',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: VALUE_SIZE[size],
          fontWeight: 700,
          lineHeight: 1,
          color: valueColor || 'var(--text-primary)',
        }}
      >
        {value}
      </div>
      {change && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, marginTop: 4, color: DIR_COLOR[direction] }}>
          {change}
        </div>
      )}
    </div>
  );
}
