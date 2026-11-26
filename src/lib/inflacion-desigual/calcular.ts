import type { SeriesBcrpResult, SerieMensual } from './series';
import { inflacionAcumulada, inflacionInteranual } from './series';
import { calcularInflacionGrupo, RUBRO_A_SERIE_PRECIO, type PesosCanasta, type RubroGasto } from './inflacion';
import { DEPARTAMENTOS, dominiosDe, type DepartamentoInfo, type Dominio } from '@/data/inflacion-desigual/departamentos';
import { pesosCanasta } from '@/data/inflacion-desigual/canasta';
import { gastoReal } from '@/data/inflacion-desigual/gastoReal';

const DECILES = Array.from({ length: 10 }, (_, i) => i + 1);

export interface DecilResultado {
  decil: number;
  inflacionEfectiva: number; // interanual %
  inflacionAcumulada: number;
  pesos: PesosCanasta;
  gastoRealAprox: number; // soles/mes, referencia informativa
}

export interface DepartamentoResultado {
  nombreGeo: string;
  nombre: string;
  deciles: DecilResultado[];
  inflacionPromedioDeciles: number; // promedio simple de los 10 deciles
  inflacionDecilMasBajo: number;
  brechaDecilMasBajoVsOficial: number;
}

export interface DatosDashboard {
  inflacionOficial: number; // interanual, IPC general Lima Metropolitana
  inflacionOficialAcumulada: number;
  primerPeriodo: string;
  ultimoPeriodo: string;
  departamentos: DepartamentoResultado[];
}

function pesosDepartamento(dep: DepartamentoInfo, decil: number): PesosCanasta {
  const mezcla = dominiosDe(dep);
  const acc: PesosCanasta = { alimentos: 0, vivienda: 0, transporte: 0, otros: 0 };

  for (const [dominio, peso] of Object.entries(mezcla) as [Dominio, number][]) {
    const pesos = pesosCanasta(decil, dominio);
    acc.alimentos += pesos.alimentos * peso;
    acc.vivienda += pesos.vivienda * peso;
    acc.transporte += pesos.transporte * peso;
    acc.otros += pesos.otros * peso;
  }
  return acc;
}

function gastoRealDepartamento(dep: DepartamentoInfo, decil: number): number {
  const mezcla = dominiosDe(dep);
  let total = 0;
  for (const [dominio, peso] of Object.entries(mezcla) as [Dominio, number][]) {
    total += gastoReal(dominio, decil) * peso;
  }
  return total;
}

/**
 * Calcula las métricas por departamento y decil a partir de series de IPC
 * ya descargadas. Pura y apta tanto para servidor como para navegador.
 */
export function calcularDatosDashboard(seriesBcrp: SeriesBcrpResult[]): DatosDashboard {
  const seriesPorRubroPrecios = new Map(seriesBcrp.map((s) => [s.rubro, s.datos]));

  const seriesPorRubro: Record<RubroGasto, SerieMensual[]> = {
    alimentos: seriesPorRubroPrecios.get(RUBRO_A_SERIE_PRECIO.alimentos) ?? [],
    vivienda: seriesPorRubroPrecios.get(RUBRO_A_SERIE_PRECIO.vivienda) ?? [],
    transporte: seriesPorRubroPrecios.get(RUBRO_A_SERIE_PRECIO.transporte) ?? [],
    otros: seriesPorRubroPrecios.get(RUBRO_A_SERIE_PRECIO.otros) ?? [],
  };

  const serieGeneral = seriesPorRubroPrecios.get('general') ?? [];

  const oficial = {
    inflacionInteranual: inflacionInteranual(serieGeneral),
    inflacionAcumulada: inflacionAcumulada(serieGeneral),
  };

  const departamentos: DepartamentoResultado[] = DEPARTAMENTOS.map((dep) => {
    const deciles: DecilResultado[] = DECILES.map((decil) => {
      const pesos = pesosDepartamento(dep, decil);
      const resultado = calcularInflacionGrupo(
        { id: `${dep.nombreGeo}-${decil}`, etiqueta: `${dep.nombre} D${decil}`, pesos },
        seriesPorRubro,
      );
      return {
        decil,
        inflacionEfectiva: resultado.inflacionInteranual,
        inflacionAcumulada: resultado.inflacionAcumulada,
        pesos,
        gastoRealAprox: gastoRealDepartamento(dep, decil),
      };
    });

    const inflacionPromedioDeciles = deciles.reduce((s, d) => s + d.inflacionEfectiva, 0) / deciles.length;
    const inflacionDecilMasBajo = deciles[0].inflacionEfectiva;

    return {
      nombreGeo: dep.nombreGeo,
      nombre: dep.nombre,
      deciles,
      inflacionPromedioDeciles,
      inflacionDecilMasBajo,
      brechaDecilMasBajoVsOficial: inflacionDecilMasBajo - oficial.inflacionInteranual,
    };
  });

  return {
    inflacionOficial: oficial.inflacionInteranual,
    inflacionOficialAcumulada: oficial.inflacionAcumulada,
    primerPeriodo: serieGeneral[0]?.periodo ?? '',
    ultimoPeriodo: serieGeneral[serieGeneral.length - 1]?.periodo ?? '',
    departamentos,
  };
}
