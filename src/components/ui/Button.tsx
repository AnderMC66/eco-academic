'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight de la acción. @default "solid" */
  variant?: 'solid' | 'outline' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Icono opcional (p.ej. un ícono de lucide-react). */
  icon?: React.ReactNode;
  /** @default "right" */
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
}

const SIZES: Record<NonNullable<ButtonProps['size']>, React.CSSProperties> = {
  sm: { padding: '8px 16px', fontSize: 13 },
  md: { padding: '12px 22px', fontSize: 14 },
  lg: { padding: '13px 30px', fontSize: 14 },
};

const VARIANTS: Record<NonNullable<ButtonProps['variant']>, React.CSSProperties> = {
  solid: { background: 'var(--brand)', color: 'var(--brand-foreground)', border: '1px solid transparent' },
  outline: { background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border-strong)' },
  ghost: { background: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' },
};

/**
 * Control de acción de radio ajustado (2px). Solid cyan para la acción
 * principal, outline para secundaria, ghost para terciaria/enlaces.
 */
export function Button({
  variant = 'solid',
  size = 'md',
  icon,
  iconPosition = 'right',
  children,
  style,
  onMouseEnter,
  onMouseLeave,
  ...props
}: ButtonProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    borderRadius: 'var(--radius)',
    border: '1px solid transparent',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition:
      'opacity var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease)',
    ...SIZES[size],
  };

  function handleEnter(e: React.MouseEvent<HTMLButtonElement>) {
    if (variant === 'solid') e.currentTarget.style.opacity = '0.85';
    else e.currentTarget.style.borderColor = 'var(--cyan-a45)';
    onMouseEnter?.(e);
  }

  function handleLeave(e: React.MouseEvent<HTMLButtonElement>) {
    if (variant === 'solid') e.currentTarget.style.opacity = '1';
    else e.currentTarget.style.borderColor = variant === 'outline' ? 'var(--border-strong)' : 'transparent';
    onMouseLeave?.(e);
  }

  return (
    <button
      style={{ ...base, ...VARIANTS[variant], ...style }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      {...props}
    >
      {icon && iconPosition === 'left' ? icon : null}
      {children}
      {icon && iconPosition === 'right' ? icon : null}
    </button>
  );
}
