'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ROLES = ['lector', 'editor', 'admin'] as const;

export function RoleSelect({ profileId, currentRol }: { profileId: string; currentRol: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  async function handleChange(rol: string) {
    setSaving(true);
    await fetch(`/api/profiles/${profileId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rol }),
    });
    setSaving(false);
    router.refresh();
  }

  return (
    <select
      defaultValue={currentRol}
      disabled={saving}
      onChange={(e) => handleChange(e.target.value)}
      style={{
        background: 'var(--surface-input)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-hairline)',
        borderRadius: 'var(--radius)',
        padding: '6px 10px',
        fontSize: 13,
      }}
    >
      {ROLES.map((rol) => (
        <option key={rol} value={rol}>
          {rol}
        </option>
      ))}
    </select>
  );
}
