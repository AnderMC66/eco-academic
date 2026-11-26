'use client';

import type React from 'react';
import { Card } from '@/components/ui';

export const nf = (n: number, d = 2) =>
  n.toLocaleString('es-PE', { minimumFractionDigits: d, maximumFractionDigits: d });

export const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 13,
  width: '100%',
};

export const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--text-muted)',
  display: 'block',
  marginBottom: 6,
};

export const fieldGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
  gap: 16,
};

export const errorStyle: React.CSSProperties = {
  color: 'var(--data-down)',
  fontWeight: 600,
  fontSize: 13,
  marginTop: 8,
};

export const resultBoxStyle: React.CSSProperties = {
  marginTop: 20,
  padding: '16px 20px',
  borderRadius: 'var(--radius)',
  background: 'var(--surface-well)',
  border: '1px solid var(--border-hairline)',
  borderLeft: '3px solid var(--brand)',
};

export const headlineStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--text-xl)',
  fontWeight: 800,
};

export const tableStyle: React.CSSProperties = {
  width: '100%',
  marginTop: 12,
  fontSize: 13,
  borderCollapse: 'collapse',
};

export const tdStyle: React.CSSProperties = {
  padding: '6px 8px',
  borderBottom: '1px solid var(--border-soft)',
  textAlign: 'left',
};

export const interpStyle: React.CSSProperties = {
  marginTop: 10,
  color: 'var(--text-muted)',
  fontSize: 13,
  lineHeight: 1.6,
};

export const formulaStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 12,
  background: 'var(--surface-well)',
  border: '1px dashed var(--border-hairline)',
  padding: '6px 10px',
  borderRadius: 'var(--radius)',
  display: 'inline-block',
  marginTop: 8,
  color: 'var(--text-muted)',
};

export function CalcCard({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <Card style={{ marginBottom: 24 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', marginBottom: 4 }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>{sub}</p>
      {children}
    </Card>
  );
}
