'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}

export function FadeIn({ children, delay = 0, direction = 'up', className, style }: FadeInProps) {
  const y = direction === 'up' ? 30 : direction === 'down' ? -30 : 0;
  const x = direction === 'left' ? 30 : direction === 'right' ? -30 : 0;

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
