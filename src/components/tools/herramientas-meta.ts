/**
 * Catálogo liviano de herramientas embebibles en temas (sin importar componentes
 * pesados como Chart.js o jStat para que pueda usarse también en /dashboard).
 */
export const HERRAMIENTAS_OPCIONES = [
  { id: 'calculadora-pib', label: 'Calculadora del PIB (C + I + G + XN)' },
  { id: 'quiz-macro', label: 'Quiz interactivo de Economía' },
  { id: 'simulador-hipotesis', label: 'Simulador de Pruebas de Hipótesis (Z / t)' },
  { id: 'simulador-keynesiano', label: 'Simulador del Multiplicador Keynesiano' },
] as const;
