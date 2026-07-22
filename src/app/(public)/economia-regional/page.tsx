'use client';

import { useState, useEffect } from 'react';
import { getIcon } from '@/lib/icon-map';
import styles from './page.module.css';

interface Department {
  id: string;
  name: string;
  population: number;
  gdp_share: number;
  main_activity: string;
}

export default function EconomiaRegionalPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  useEffect(() => {
    fetch('/data/ubigeo_departamentos.json')
      .then(res => res.json())
      .then(data => {
        setDepartments(data);
        if (data.length > 0) {
          setSelectedDept(data.find((d: Department) => d.name === 'LIMA') || data[0]);
        }
      })
      .catch(err => console.error("Error loading Open Admin Data:", err));
  }, []);

  const MapIcon = getIcon('map');
  const UsersIcon = getIcon('users');
  const TrendingIcon = getIcon('trending-up');
  const BriefcaseIcon = getIcon('briefcase');

  const filteredData = departments.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <MapIcon size={48} color="var(--brand)" style={{ marginBottom: 16 }} />
        <h1 className={styles.title}>Explorador Regional</h1>
        <p className={styles.subtitle}>
          Base de datos "Open Admin Data Perú". Explora los indicadores económicos y demográficos 
          de los 24 departamentos y la provincia constitucional del Callao.
        </p>
      </header>

      <div className={styles.mapContainer}>
        {/* Tabla / Buscador */}
        <div className={styles.tableWrapper}>
          <div className={styles.searchBar}>
            <input 
              type="text" 
              placeholder="Buscar región (ej. Cusco, Arequipa)..." 
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Ubigeo</th>
                <th>Departamento</th>
                <th>Aporte PIB</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(dept => (
                <tr 
                  key={dept.id} 
                  onClick={() => setSelectedDept(dept)}
                  style={{ background: selectedDept?.id === dept.id ? 'rgba(0, 255, 204, 0.05)' : '' }}
                >
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{dept.id}</td>
                  <td className={styles.deptName}>{dept.name}</td>
                  <td>
                    <span className={styles.badge}>{dept.gdp_share}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Panel de Detalle */}
        <div className={styles.card}>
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
                    <div 
                      className={styles.barFill} 
                      style={{ width: `${Math.max(selectedDept.gdp_share, 1)}%` }}
                    ></div>
                  </div>
                  <span className={styles.chartValue}>{selectedDept.gdp_share}%</span>
                </div>

                <div className={styles.chartRow}>
                  <span className={styles.chartRegionName}>Resto del Perú</span>
                  <div className={styles.barBackground}>
                    <div 
                      className={styles.barFillRest} 
                      style={{ width: `${100 - selectedDept.gdp_share}%` }}
                    ></div>
                  </div>
                  <span className={styles.chartValue}>{(100 - selectedDept.gdp_share).toFixed(1)}%</span>
                </div>
              </div>
              
              <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border-soft)', fontSize: 12, color: 'var(--text-muted)' }}>
                * Datos administrativos basados en el estándar nacional de Ubigeos. <br />
                Aportes al PBI y población son referenciales.
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              Selecciona un departamento de la tabla para ver sus detalles.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
