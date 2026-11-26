'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { TabFinanciera } from './calculadoras/TabFinanciera';

const TabEstadistica = dynamic(
  () => import('./calculadoras/TabEstadistica').then((m) => m.TabEstadistica),
  { loading: () => <TabFallback /> },
);

const TabSolesHistoricos = dynamic(
  () => import('./calculadoras/TabSolesHistoricos').then((m) => m.TabSolesHistoricos),
  { loading: () => <TabFallback /> },
);

function TabFallback() {
  return (
    <p style={{ color: 'var(--text-muted)', fontSize: 13, padding: '24px 0', textAlign: 'center' }}>
      Cargando calculadora…
    </p>
  );
}

type Tab = 'financiera' | 'estadistica' | 'soles';

const TABS: { id: Tab; label: string }[] = [
  { id: 'financiera', label: 'Matemática financiera' },
  { id: 'estadistica', label: 'Estadística inferencial' },
  { id: 'soles', label: 'Soles históricos' },
];

export function Calculadoras() {
  const [tab, setTab] = useState<Tab>('financiera');

  // Con roles de tablist/tab, aria-selected y navegación por flechas se
  // comportan como un widget de pestañas accesible.
  function moverFoco(e: React.KeyboardEvent<HTMLDivElement>) {
    const direccion = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (direccion === 0) return;
    e.preventDefault();

    const actual = TABS.findIndex((t) => t.id === tab);
    const siguiente = TABS[(actual + direccion + TABS.length) % TABS.length];
    setTab(siguiente.id);
    document.getElementById(`tab-${siguiente.id}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Tipo de calculadora"
        onKeyDown={moverFoco}
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32, justifyContent: 'center' }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            style={{
              padding: '10px 20px',
              border: `2px solid ${tab === t.id ? 'var(--brand)' : 'var(--border-hairline)'}`,
              borderRadius: 'var(--radius)',
              background: tab === t.id ? 'var(--brand)' : 'transparent',
              color: tab === t.id ? 'var(--brand-foreground)' : 'var(--text-primary)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'financiera' && (
        <div role="tabpanel" id="panel-financiera" aria-labelledby="tab-financiera">
          <TabFinanciera />
        </div>
      )}
      {tab === 'estadistica' && (
        <div role="tabpanel" id="panel-estadistica" aria-labelledby="tab-estadistica">
          <TabEstadistica />
        </div>
      )}
      {tab === 'soles' && (
        <div role="tabpanel" id="panel-soles" aria-labelledby="tab-soles">
          <TabSolesHistoricos />
        </div>
      )}
    </div>
  );
}
