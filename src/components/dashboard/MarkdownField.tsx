'use client';

import { useState } from 'react';
import { MarkdownRenderer } from '@/components/content/MarkdownRenderer';

export interface MarkdownFieldProps {
  name: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
}

/**
 * Textarea de Markdown con preview en vivo usando el mismo renderer público.
 * El textarea lleva `name` para viajar como parte normal de un <form>.
 */
export function MarkdownField({ name, label, defaultValue = '', required, rows = 10 }: MarkdownFieldProps) {
  const [value, setValue] = useState(defaultValue);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label htmlFor={name} style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        {label}
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <textarea
          id={name}
          name={name}
          required={required}
          rows={rows}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            padding: 12,
            background: 'var(--surface-input)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius)',
            resize: 'vertical',
          }}
        />
        <div
          style={{
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius)',
            padding: 12,
            overflowY: 'auto',
            maxHeight: 400,
          }}
        >
          <MarkdownRenderer>{value || '_Vista previa..._'}</MarkdownRenderer>
        </div>
      </div>
    </div>
  );
}
