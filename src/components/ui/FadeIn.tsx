'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}

const OFFSET = 30;

/**
 * Entrada suave al aparecer en viewport.
 *
 * `once: true` evita que el bloque se re-anime al volver a subir, y
 * `useReducedMotion` desactiva el desplazamiento para quien pide menos
 * movimiento en el sistema (el fundido se mantiene, que no marea).
 */
export function FadeIn({ children, delay = 0, direction = 'up', className, style }: FadeInProps) {
  const reduceMotion = useReducedMotion();

  const y = reduceMotion ? 0 : direction === 'up' ? OFFSET : direction === 'down' ? -OFFSET : 0;
  const x = reduceMotion ? 0 : direction === 'left' ? OFFSET : direction === 'right' ? -OFFSET : 0;

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.5,
        delay: reduceMotion ? 0 : delay,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
