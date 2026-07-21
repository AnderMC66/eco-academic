'use client';

import React from 'react';
import Link from 'next/link';

interface ButtonOwnProps {
  /** Visual weight de la acción. @default "solid" */
  variant?: 'solid' | 'outline' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Icono opcional (p.ej. un ícono de lucide-react). */
  icon?: React.ReactNode;
  /** @default "right" */
  iconPosition?: 'left' | 'right';
  /**
   * Si se pasa, el control se renderiza como <Link> con la misma apariencia.
   * Evita el patrón inválido de un <button> anidado dentro de un <a>.
   */
  href?: string;
  children?: React.ReactNode;
}

export type ButtonProps = ButtonOwnProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps | 'type'>;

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
 * Con `href` se renderiza como enlace (Next Link) con la misma apariencia.
 */
export function Button({
  variant = 'solid',
  size = 'md',
  icon,
  iconPosition = 'right',
  href,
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
      'all var(--dur-base) var(--ease-spring)',
    ...SIZES[size],
  };

  function handleEnter(e: React.MouseEvent<HTMLButtonElement & HTMLAnchorElement>) {
    if (variant === 'solid') {
      e.currentTarget.style.opacity = '1';
      e.currentTarget.style.boxShadow = 'var(--glow-cyan)';
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.background = 'linear-gradient(135deg, var(--brand) 0%, #00e0ff 100%)';
    } else {
      e.currentTarget.style.borderColor = 'var(--cyan-a45)';
      e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 200, 232, 0.15)';
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.background = 'rgba(0, 200, 232, 0.05)';
    }
    onMouseEnter?.(e);
  }

  function handleLeave(e: React.MouseEvent<HTMLButtonElement & HTMLAnchorElement>) {
    if (variant === 'solid') {
      e.currentTarget.style.opacity = '1';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.background = 'var(--brand)';
    } else {
      e.currentTarget.style.borderColor = variant === 'outline' ? 'var(--border-strong)' : 'transparent';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.background = 'transparent';
    }
    onMouseLeave?.(e);
  }

  const shared = {
    style: { ...base, ...VARIANTS[variant], ...style },
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
  };

  const content = (
    <>
      {icon && iconPosition === 'left' ? icon : null}
      {children}
      {icon && iconPosition === 'right' ? icon : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} {...shared} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  return (
    <button {...shared} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
