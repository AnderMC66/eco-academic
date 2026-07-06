import { HelpCircle, type LucideIcon, icons } from 'lucide-react';

/**
 * Convierte un nombre de ícono en kebab-case (como se guarda en Supabase,
 * p.ej. "trending-up", "bar-chart-2") al componente PascalCase de lucide-react
 * (TrendingUp, BarChart2). Si el nombre no existe, cae a HelpCircle en vez de
 * romper el render.
 */
export function getIcon(name: string | null | undefined): LucideIcon {
  if (!name) return HelpCircle;

  const pascalCase = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  return icons[pascalCase as keyof typeof icons] ?? HelpCircle;
}
