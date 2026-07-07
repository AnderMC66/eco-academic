// Valores tomados del ticker que se repite al pie de cada página del sitio
// legado (`const D = { ticker: [...] }`). Son los valores de referencia
// "manual"; PEN/USD lo sobrescribe el cron de Fase 8 (fuente 'api') en su
// primera corrida — ver src/app/api/indicadores/sync/route.ts.
export const INDICADORES = [
  {
    simbolo: 'PEN/USD',
    etiqueta: 'Tipo de Cambio',
    valor: 'S/ 3.402',
    cambio: '+0.08%',
    direccion: 'up',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 0,
  },
  {
    simbolo: 'BCRP-TASA-REF',
    etiqueta: 'Tasa de Interés de Referencia',
    valor: '5.25%',
    cambio: 'Sin cambio',
    direccion: 'neutral',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 1,
  },
  {
    simbolo: 'IPC-INFLACION',
    etiqueta: 'Inflación (IPC)',
    valor: '2.4%',
    cambio: '▼ -0.1pp',
    direccion: 'down',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 2,
  },
  {
    simbolo: 'PBI-PERU',
    etiqueta: 'PBI Perú',
    valor: '+3.9%',
    cambio: '▲ +2.3pp',
    direccion: 'up',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 3,
  },
  {
    simbolo: 'DESEMPLEO-LIMA',
    etiqueta: 'Desempleo (Lima)',
    valor: '6.8%',
    cambio: '▼ -0.3pp',
    direccion: 'down',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 4,
  },
  {
    simbolo: 'RIESGO-PAIS',
    etiqueta: 'Riesgo País (EMBI)',
    valor: '168 pb',
    cambio: '▼ -4 pb',
    direccion: 'down',
    fuente: 'manual',
    visibleEnTicker: true,
    visibleEnDashboard: true,
    orden: 5,
  },
];

// Series históricas del panel de datos económicos (ex `demoData` en
// datos-economicos.html), guardadas como config genérica por si el dashboard
// suma gráficos más adelante. Ninguna página los consume todavía.
export const CONFIG_ENTRIES = [
  {
    key: 'dashboard.pbi_trimestral',
    scope: 'dashboard',
    description: 'Crecimiento del PIB, últimos 8 trimestres (%)',
    value: {
      labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1', 'Q2', 'Q3', 'Q4'],
      data: [2.5, 2.8, 3.0, 3.2, 2.9, 3.1, 3.0, 3.1],
    },
  },
  {
    key: 'dashboard.ipc_mensual',
    scope: 'dashboard',
    description: 'Inflación mensual IPC, últimos 12 meses (%)',
    value: {
      labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
      data: [0.3, 0.2, 0.4, 0.3, 0.2, 0.3, 0.2, 0.3, 0.4, 0.3, 0.2, 0.3],
    },
  },
  {
    key: 'dashboard.historico',
    scope: 'dashboard',
    description: 'Tabla de indicadores históricos del panel de datos',
    value: [
      { indicador: 'PIB Trimestral', valor: '3.1%', periodo: 'Q1 2026', variacion: '+0.3%' },
      { indicador: 'IPC Mensual', valor: '0.3%', periodo: 'Jun 2026', variacion: '-0.1%' },
      { indicador: 'Tasa Referencial', valor: '4.75%', periodo: 'Jun 2026', variacion: '-0.25%' },
      { indicador: 'Empleo Formal', valor: '73.8%', periodo: 'Q1 2026', variacion: '+1.5%' },
      { indicador: 'Pobreza', valor: '25.8%', periodo: '2025', variacion: '-1.7%' },
    ],
  },
];
