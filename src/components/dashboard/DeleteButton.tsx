'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export interface DeleteButtonProps {
  url: string;
  confirmMessage: string;
  redirectTo: string;
}

export function DeleteButton({ url, confirmMessage, redirectTo }: DeleteButtonProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(confirmMessage)) return;
    setDeleting(true);
    await fetch(url, { method: 'DELETE' });
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <Button type="button" variant="outline" disabled={deleting} onClick={handleDelete} style={{ borderColor: 'var(--data-down)', color: 'var(--data-down)' }}>
      {deleting ? 'Eliminando…' : 'Eliminar'}
    </Button>
  );
}
