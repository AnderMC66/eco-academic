'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { requestJson } from '@/lib/api-client';

const ROLES = ['lector', 'editor', 'admin'] as const;

export function RoleSelect({ profileId, currentRol }: { profileId: string; currentRol: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(rol: string) {
    setError(null);
    setSaving(true);
    const res = await requestJson(`/api/profiles/${profileId}`, { method: 'PATCH', body: { rol } });
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'No se pudo cambiar el rol');
      return;
    }
    router.refresh();
  }

  return (
    <div>
      <select
        defaultValue={currentRol}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value)}
        className="form-input"
        style={{ width: 'auto', padding: '6px 10px' }}
      >
        {ROLES.map((rol) => (
          <option key={rol} value={rol}>
            {rol}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" style={{ color: 'var(--data-down)', fontSize: 12, marginTop: 4 }}>
          {error}
        </p>
      )}
    </div>
  );
}
