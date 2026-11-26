'use client';

import { useMemo, useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { getIcon } from '@/lib/icon-map';
import { interpolateRamp, SEQ_CYAN } from '@/lib/inflacion-desigual/colors';
import type { Departamento } from '@/data/regional/departamentos';
import styles from '@/app/(public)/economia-regional/page.module.css';

const UsersIcon = getIcon('users');
const TrendingIcon = getIcon('trending-up');
const BriefcaseIcon = getIcon('briefcase');

const GEO_URL = '/geo/peru_departamental.geojson';

type MapMetric = 'gdp_share' | 'population';
type SortKey = 'id' | 'name' | 'gdp_share' | 'population';

function normalizeGeoName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
}

export function ExploradorRegional({ departamentos }: { departamentos: Departamento[] }) {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    () => (departamentos.find((d) => d.name === 'LIMA') ?? departamentos[0])?.id ?? '',
  );
  const [compareId, setCompareId] = useState<string>(
    () => (departamentos.find((d) => d.name === 'AREQUIPA') ?? departamentos[1])?.id ?? '',
  );
  const [metric, setMetric] = useState<MapMetric>('gdp_share');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [hoveredDept, setHoveredDept] = useState<Departamento | null>(null);

  const byGeoName = useMemo(() => {
    const map = new Map<string, Departamento>();
    for (const d of departamentos) {
      map.set(normalizeGeoName(d.name), d);
    }
    return map;
  }, [departamentos]);

  const { minVal, maxVal } = useMemo(() => {
    const vals = departamentos.map((d) => d[metric]);
    return { minVal: Math.min(...vals), maxVal: Math.max(...vals) };
  }, [departamentos, metric]);

  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q ? departamentos.filter((d) => d.name.toLowerCase().includes(q)) : [...departamentos];
    list.sort((a, b) => {
      const mul = sortAsc ? 1 : -1;
      if (sortKey === 'gdp_share' || sortKey === 'population') {
        return (a[sortKey] - b[sortKey]) * mul;
      }
      return a[sortKey].localeCompare(b[sortKey], 'es') * mul;
    });
    return list;
  }, [departamentos, search, sortKey, sortAsc]);

  const selectedDept = departamentos.find((d) => d.id === selectedId) ?? null;
  const compareDept = departamentos.find((d) => d.id === compareId) ?? null;

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'id' || key === 'name');
    }
  }

  return (
    <div className={styles.explorerShell}>
      {/* Mapa + Tabla */}
      <div className={styles.leftColumn}>
        <div className={styles.mapPanel}>
          <div className={styles.mapHeader}>
            <span className={styles.chartTitle} style={{ marginBottom: 0 }}>
              Mapa departamental
            </span>
            <div className={styles.metricToggle} role="group" aria-label="Métrica del mapa">
              <button
                type="button"
                className={`${styles.metricBtn} ${metric === 'gdp_share' ? styles.metricBtnActive : ''}`}
                aria-pressed={metric === 'gdp_share'}
                onClick={() => setMetric('gdp_share')}
              >
                Aporte PIB (%)
              </button>
              <button
                type="button"
                className={`${styles.metricBtn} ${metric === 'population' ? styles.metricBtnActive : ''}`}
                aria-pressed={metric === 'population'}
                onClick={() => setMetric('population')}
              >
                Población
              </button>
            </div>
          </div>

          <div style={{ position: 'relative', width: '100%', maxWidth: 420, margin: '0 auto' }}>
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ center: [-75.0, -9.2], scale: 1500 }}
              width={420}
              height={480}
              style={{ width: '100%', height: 'auto' }}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const geoName = String(geo.properties.NOMBDEP ?? '');
                    const dept = byGeoName.get(normalizeGeoName(geoName));
                    const isSelected = dept?.id === selectedId;
                    // Escala logarítmica suave para que Lima no opaque al resto del país.
                    const t = dept
                      ? (Math.log1p(dept[metric]) - Math.log1p(minVal)) /
                        (Math.log1p(maxVal) - Math.log1p(minVal) || 1)
                      : 0;
                    const fill = dept ? interpolateRamp(SEQ_CYAN, t) : 'var(--surface-well)';

                    return (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        tabIndex={0}
                        role="button"
                        aria-pressed={isSelected}
                        aria-label={
                          dept
                            ? `${dept.name}: ${dept.gdp_share}% del PIB, ${dept.population.toLocaleString('es-PE')} habitantes`
                            : geoName
                        }
                        onMouseEnter={() => setHoveredDept(dept ?? null)}
                        onMouseLeave={() => setHoveredDept(null)}
                        onFocus={() => setHoveredDept(dept ?? null)}
                        onBlur={() => setHoveredDept(null)}
                        onClick={() => dept && setSelectedId(dept.id)}
                        onKeyDown={(e) => {
                          if ((e.key === 'Enter' || e.key === ' ') && dept) {
                            e.preventDefault();
                            setSelectedId(dept.id);
                          }
                        }}
                        style={{
                          default: {
                            fill,
                            stroke: isSelected ? 'var(--accent)' : 'var(--background)',
                            strokeWidth: isSelected ? 2 : 0.75,
                            cursor: 'pointer',
                          },
                          hover: {
                            fill,
                            stroke: 'var(--brand)',
                            strokeWidth: 1.5,
                            cursor: 'pointer',
                          },
                          pressed: {
                            fill,
                            stroke: 'var(--accent)',
                            strokeWidth: 2,
                          },
                        }}
                      />
                    );
                  })
                }
              </Geographies>
            </ComposableMap>

            {hoveredDept && (
              <div className={styles.mapTooltip}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{hoveredDept.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  Aporte PIB: <span style={{ fontFamily: 'var(--font-mono)' }}>{hoveredDept.gdp_share}%</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                  Población:{' '}
                  <span style={{ fontFamily: 'var(--font-mono)' }}>
                    {hoveredDept.population.toLocaleString('es-PE')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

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

          <div style={{ overflowX: 'auto' }}>
            <table className={styles.table}>
              <caption className={styles.visuallyHidden}>
                Departamentos del Perú. Selecciona una fila para ver el detalle.
              </caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort={sortKey === 'id' ? (sortAsc ? 'ascending' : 'descending') : 'none'}>
                    <button type="button" className={styles.sortButton} onClick={() => toggleSort('id')}>
                      Ubigeo {sortKey === 'id' ? (sortAsc ? '▲' : '▼') : ''}
                    </button>
                  </th>
                  <th scope="col" aria-sort={sortKey === 'name' ? (sortAsc ? 'ascending' : 'descending') : 'none'}>
                    <button type="button" className={styles.sortButton} onClick={() => toggleSort('name')}>
                      Departamento {sortKey === 'name' ? (sortAsc ? '▲' : '▼') : ''}
                    </button>
                  </th>
                  <th scope="col" aria-sort={sortKey === 'gdp_share' ? (sortAsc ? 'ascending' : 'descending') : 'none'}>
                    <button type="button" className={styles.sortButton} onClick={() => toggleSort('gdp_share')}>
                      Aporte PIB {sortKey === 'gdp_share' ? (sortAsc ? '▲' : '▼') : ''}
                    </button>
                  </th>
                  <th scope="col" aria-sort={sortKey === 'population' ? (sortAsc ? 'ascending' : 'descending') : 'none'}>
                    <button type="button" className={styles.sortButton} onClick={() => toggleSort('population')}>
                      Población {sortKey === 'population' ? (sortAsc ? '▲' : '▼') : ''}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((dept) => {
                  const isSelected = selectedId === dept.id;
                  return (
                    <tr key={dept.id} aria-selected={isSelected} className={isSelected ? styles.rowSelected : undefined}>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{dept.id}</td>
                      <td className={styles.deptName}>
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
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                        {dept.population.toLocaleString('es-PE')}
                      </td>
                    </tr>
                  );
                })}
                {filteredData.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ color: 'var(--text-muted)' }}>
                      Ninguna región coincide con “{search}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Panel de Detalle + Comparador */}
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

            <div className={styles.chartSection}>
              <h3 className={styles.chartTitle}>Participación en el PIB nacional</h3>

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

            {/* Comparador rápido contra otra región */}
            <div className={styles.chartSection}>
              <label htmlFor="comparar-region" className={styles.chartTitle} style={{ display: 'block' }}>
                Comparar contra otra región
              </label>
              <select
                id="comparar-region"
                className="form-input"
                value={compareId}
                onChange={(e) => setCompareId(e.target.value)}
              >
                {departamentos.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.gdp_share}% PIB)
                  </option>
                ))}
              </select>

              {compareDept && (
                <div className={styles.compareBox}>
                  <div className={styles.compareRow}>
                    <span>Población</span>
                    <span>
                      {(selectedDept.population / compareDept.population).toFixed(2)}× vs {compareDept.name}
                    </span>
                  </div>
                  <div className={styles.compareRow}>
                    <span>Peso en PIB</span>
                    <span>
                      {selectedDept.gdp_share}% vs {compareDept.gdp_share}%
                    </span>
                  </div>
                  <div className={styles.compareRow}>
                    <span>Actividad</span>
                    <span>{compareDept.main_activity}</span>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.detailFootnote}>
              * Datos administrativos basados en el estándar nacional de Ubigeos. <br />
              Aportes al PBI y población son referenciales.
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>Selecciona un departamento de la tabla o el mapa para ver sus detalles.</div>
        )}
      </div>
    </div>
  );
}
