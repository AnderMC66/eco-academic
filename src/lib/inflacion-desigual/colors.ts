// Rampas de color del dashboard, alineadas a la paleta "financial terminal" del
// resto del sitio (navy oscuro -> cian de marca) en vez de la rampa azul clara
// original, para que el choropleth contraste bien sobre un fondo siempre oscuro.

/** Rampa secuencial (navy oscuro -> cian de marca) para el choropleth de inflación efectiva. */
export const SEQ_CYAN = [
  '#0F2240', // navy-700 (valor más bajo)
  '#123A57',
  '#14506D',
  '#106685',
  '#04809E',
  '#0099B8',
  '#00B4D2',
  '#00C8E8', // cyan-500 (valor más alto)
] as const;

/** Divergente azul (menos que oficial) <-> rojo (más que oficial), con gris neutro al medio. */
export const DIVERGING_BLUE_RED = {
  negPole: '#0F2240',
  neutral: '#5B7A9A',
  posPole: '#FF4757',
};

export const RUBRO_COLOR: Record<'alimentos' | 'vivienda' | 'transporte' | 'otros', string> = {
  alimentos: 'var(--cyan-500)',
  vivienda: 'var(--emerald-400)',
  transporte: 'var(--amber-500)',
  otros: 'var(--violet-400)',
};

/** Interpola linealmente sobre una rampa de hex colors dado t en [0,1]. */
export function interpolateRamp(ramp: readonly string[], t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const idx = clamped * (ramp.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return ramp[lo];
  const frac = idx - lo;
  return mixHex(ramp[lo], ramp[hi], frac);
}

function mixHex(a: string, b: string, t: number): string {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const r = Math.round(pa.r + (pb.r - pa.r) * t);
  const g = Math.round(pa.g + (pb.g - pa.g) * t);
  const bl = Math.round(pa.b + (pb.b - pa.b) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

/** Color para la brecha (inflación grupo - inflación oficial) sobre la rampa divergente. */
export function colorBrecha(brecha: number, maxAbs: number): string {
  const t = Math.max(-1, Math.min(1, brecha / (maxAbs || 1)));
  if (t >= 0) return mixHex(DIVERGING_BLUE_RED.neutral, DIVERGING_BLUE_RED.posPole, t);
  return mixHex(DIVERGING_BLUE_RED.neutral, DIVERGING_BLUE_RED.negPole, -t);
}
