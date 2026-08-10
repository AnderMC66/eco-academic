'use client';

import { useMemo, useState } from 'react';
import { getIcon } from '@/lib/icon-map';
import type { Departamento } from '@/data/regional/departamentos';
import styles from '@/app/(public)/economia-regional/page.module.css';

// Resueltos a nivel de módulo: getIcon() dentro del render devuelve un
// componente nuevo en cada pasada y React lo trata como otro tipo, perdiendo
// el estado del subárbol.
const UsersIcon = getIcon('users');
const TrendingIcon = getIcon('trending-up');
const BriefcaseIcon = getIcon('briefcase');

export function ExploradorRegional({ departamentos }: { departamentos: Departamento[] }) {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    () => (departamentos.find((d) => d.name === 'LIMA') ?? departamentos[0])?.id ?? '',
  );

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? departamentos.filter((d) => d.name.toLowerCase().includes(q)) : departamentos;
  }, [departamentos, search]);

  const selectedDept = departamentos.find((d) => d.id === selectedId) ?? null;

  return (
    <div className={styles.mapContainer}>
      {/* Tabla / Buscador */}
      <div className={styles.tableWrapper}>
        <div className={styles.searchBar}>
          <label htmlFor="buscar-region" className={styles.visuallyHidden}>
            Buscar región
          </label>
          <input
            id="buscar-region"
            type="search"
            placeholder="Buscar región (ej. Cusco, Arequipa)..."
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className={styles.table}>
          <caption className={styles.visuallyHidden}>
            Departamentos del Perú. Selecciona una fila para ver el detalle.
          </caption>
          <thead>
            <tr>
              <th scope="col">Ubigeo</th>
              <th scope="col">Departamento</th>
              <th scope="col">Aporte PIB</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((dept) => {
              const isSelected = selectedId === dept.id;
              return (
                <tr key={dept.id} aria-selected={isSelected} className={isSelected ? styles.rowSelected : undefined}>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{dept.id}</td>
                  <td className={styles.deptName}>
                    {/* Botón real: la fila antes solo respondía a click, así que
                        con teclado el explorador era inoperable. */}
                    <button
                      type="button"
                      className={styles.rowButton}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(dept.id)}
                    >
                      {dept.name}
                    </button>
                  </td>
                  <td>
                    <span className={styles.badge}>{dept.gdp_share}%</span>
                  </td>
                </tr>
              );
            })}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={3} style={{ color: 'var(--text-muted)' }}>
                  Ninguna región coincide con “{search}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Panel de Detalle */}
      <div className={styles.card} aria-live="polite">
        {selectedDept ? (
          <>
            <h2 className={styles.detailTitle}>{selectedDept.name}</h2>

            <div className={styles.statRow}>
              <span className={styles.statLabel}>
                <UsersIcon size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
                Población Estimada
              </span>
              <span className={styles.statValue}>{selectedDept.population.toLocaleString('es-PE')} hab.</span>
            </div>

            <div className={styles.statRow}>
              <span className={styles.statLabel}>
                <TrendingIcon size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
                Aporte al PIB Nacional
              </span>
              <span className={styles.statValue}>{selectedDept.gdp_share}%</span>
            </div>

            <div className={styles.statRow}>
              <span className={styles.statLabel}>
                <BriefcaseIcon size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
                Actividad Principal
              </span>
              <span className={styles.statValue}>{selectedDept.main_activity}</span>
            </div>

            {/* Gráfico Estadístico CSS Puro */}
            <div className={styles.chartSection}>
              <h3 className={styles.chartTitle}>Comparativa de PBI a nivel nacional</h3>

              <div className={styles.chartRow}>
                <span className={styles.chartRegionName}>{selectedDept.name}</span>
                <div className={styles.barBackground}>
                  <div className={styles.barFill} style={{ width: `${Math.max(selectedDept.gdp_share, 1)}%` }} />
                </div>
                <span className={styles.chartValue}>{selectedDept.gdp_share}%</span>
              </div>

              <div className={styles.chartRow}>
                <span className={styles.chartRegionName}>Resto del Perú</span>
                <div className={styles.barBackground}>
                  <div className={styles.barFillRest} style={{ width: `${100 - selectedDept.gdp_share}%` }} />
                </div>
                <span className={styles.chartValue}>{(100 - selectedDept.gdp_share).toFixed(1)}%</span>
              </div>
            </div>

            <div className={styles.detailFootnote}>
              * Datos administrativos basados en el estándar nacional de Ubigeos. <br />
              Aportes al PBI y población son referenciales.
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>Selecciona un departamento de la tabla para ver sus detalles.</div>
        )}
      </div>
    </div>
  );
}
