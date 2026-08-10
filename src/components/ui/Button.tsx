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
  className?: string;
}

export type ButtonProps = ButtonOwnProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps | 'type'>;

/**
 * Control de acción de radio ajustado (2px). Solid cyan para la acción
 * principal, outline para secundaria, ghost para terciaria/enlaces.
 * Con `href` se renderiza como enlace (Next Link) con la misma apariencia.
 *
 * El estado hover/active vive en CSS (`.btn`, ver globals.css), no en
 * manipulación directa del DOM: así el mismo realce aplica al foco por
 * teclado y `prefers-reduced-motion` puede anular el desplazamiento, dos
 * cosas que los handlers de ratón no cubrían.
 */
export function Button({
  variant = 'solid',
  size = 'md',
  icon,
  iconPosition = 'right',
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' ? icon : null}
      {children}
      {icon && iconPosition === 'right' ? icon : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
