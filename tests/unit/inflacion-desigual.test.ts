import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  NACIONAL_RUBRO_PROMEDIO,
  PESOS_POR_DECIL_NACIONAL,
  pesosCanasta,
} from '@/data/inflacion-desigual/canasta';
import { calcularInflacionGrupo } from '@/lib/inflacion-desigual/inflacion';
import { inflacionAcumulada, inflacionInteranual, toIndiceAcumulado } from '@/lib/inflacion-desigual/bcrp';
import type { SerieMensual } from '@/lib/inflacion-desigual/bcrp';
import type { RubroGasto } from '@/lib/inflacion-desigual/inflacion';

const RUBROS: RubroGasto[] = ['alimentos', 'vivienda', 'transporte', 'otros'];

/** Serie de n periodos con una variación mensual constante. */
function serieConstante(varMensual: number, n = 12): SerieMensual[] {
  return Array.from({ length: n }, (_, i) => ({
    periodo: `2026-${String(i + 1).padStart(2, '0')}`,
    varPorcentual: varMensual,
  }));
}

describe('canasta: calibración por decil', () => {
  /**
   * La cabecera de canasta.ts afirma que el gradiente por decil está
   * "calibrado para que el promedio de los 10 deciles sea exactamente igual a
   * NACIONAL_RUBRO_PROMEDIO". Es un supuesto metodológico declarado, no un
   * dato de INEI, y es la pieza más frágil del modelo: si alguien retoca un
   * decil a ojo, la afirmación deja de ser cierta en silencio.
   */
  for (const rubro of RUBROS) {
    test(`el promedio de los 10 deciles reproduce el share nacional de ${rubro}`, () => {
      const suma = Object.values(PESOS_POR_DECIL_NACIONAL).reduce((acc, d) => acc + d[rubro], 0);
      assert.equal(suma / 10, NACIONAL_RUBRO_PROMEDIO[rubro]);
    });
  }

  test('cada decil suma 100 %', () => {
    for (const [decil, pesos] of Object.entries(PESOS_POR_DECIL_NACIONAL)) {
      const total = RUBROS.reduce((acc, r) => acc + pesos[r], 0);
      assert.equal(total, 100, `el decil ${decil} suma ${total}, no 100`);
    }
  });

  test('la ley de Engel se cumple: el decil 1 gasta más en alimentos que el 10', () => {
    assert.ok(PESOS_POR_DECIL_NACIONAL[1].alimentos > PESOS_POR_DECIL_NACIONAL[10].alimentos);
  });

  test('el peso en alimentos es monótonamente decreciente por decil', () => {
    for (let d = 1; d < 10; d++) {
      assert.ok(
        PESOS_POR_DECIL_NACIONAL[d].alimentos > PESOS_POR_DECIL_NACIONAL[d + 1].alimentos,
        `el decil ${d + 1} no gasta menos en alimentos que el ${d}`,
      );
    }
  });
});

describe('pesosCanasta', () => {
  test('devuelve proporciones normalizadas que suman 1', () => {
    for (let decil = 1; decil <= 10; decil++) {
      const pesos = pesosCanasta(decil, 'sierraRural');
      const total = RUBROS.reduce((acc, r) => acc + pesos[r], 0);
      assert.ok(Math.abs(total - 1) < 1e-9, `decil ${decil}: suma ${total}`);
    }
  });

  test('lima metropolitana es la referencia sin ajuste', () => {
    // AJUSTE_DOMINIO.limaMetropolitana es 1.0 en los tres rubros ajustados, así
    // que el resultado debe ser el peso nacional del decil dividido entre 100.
    const pesos = pesosCanasta(5, 'limaMetropolitana');
    assert.ok(Math.abs(pesos.alimentos - 0.3) < 1e-9);
    assert.ok(Math.abs(pesos.vivienda - 0.2) < 1e-9);
  });

  test('el ámbito rural pesa más en alimentos que el urbano, a igual decil', () => {
    assert.ok(pesosCanasta(3, 'sierraRural').alimentos > pesosCanasta(3, 'sierraUrbana').alimentos);
    assert.ok(pesosCanasta(3, 'costaRural').alimentos > pesosCanasta(3, 'costaUrbana').alimentos);
  });

  test('ningún peso sale negativo aunque los ajustes se acumulen', () => {
    for (let decil = 1; decil <= 10; decil++) {
      for (const dominio of ['limaMetropolitana', 'costaRural', 'sierraRural', 'selvaRural'] as const) {
        for (const rubro of RUBROS) {
          assert.ok(pesosCanasta(decil, dominio)[rubro] >= 0);
        }
      }
    }
  });
});

describe('agregación de inflación', () => {
  test('inflacionAcumulada compone, no suma', () => {
    // 12 meses al 1% no son 12%, son (1.01^12 − 1) = 12.6825%.
    assert.equal(inflacionAcumulada(serieConstante(1)).toFixed(4), '12.6825');
  });

  test('inflacionInteranual solo mira los últimos 12 periodos', () => {
    const serie = [...serieConstante(5, 6), ...serieConstante(1, 12)];
    assert.equal(inflacionInteranual(serie).toFixed(4), '12.6825');
  });

  test('una serie plana a 0 % no acumula inflación', () => {
    assert.equal(inflacionAcumulada(serieConstante(0)), 0);
  });

  test('toIndiceAcumulado arranca aplicando ya la primera variación sobre base 100', () => {
    const indice = toIndiceAcumulado(serieConstante(1, 3));
    assert.equal(indice[0].indice.toFixed(4), '101.0000');
    assert.equal(indice[2].indice.toFixed(4), '103.0301');
  });
});

describe('calcularInflacionGrupo', () => {
  const series = (alimentos: number, resto: number): Record<RubroGasto, SerieMensual[]> => ({
    alimentos: serieConstante(alimentos),
    vivienda: serieConstante(resto),
    transporte: serieConstante(resto),
    otros: serieConstante(resto),
  });

  test('con una canasta de un solo rubro reproduce la serie de ese rubro', () => {
    const r = calcularInflacionGrupo(
      { id: 'x', etiqueta: 'x', pesos: { alimentos: 1, vivienda: 0, transporte: 0, otros: 0 } },
      series(1, 99),
    );
    assert.equal(r.inflacionInteranual.toFixed(4), '12.6825');
  });

  test('el resultado queda entre la serie más baja y la más alta', () => {
    const r = calcularInflacionGrupo(
      { id: 'x', etiqueta: 'x', pesos: { alimentos: 0.4, vivienda: 0.2, transporte: 0.1, otros: 0.3 } },
      series(2, 0.5),
    );
    const baja = inflacionInteranual(serieConstante(0.5));
    const alta = inflacionInteranual(serieConstante(2));
    assert.ok(r.inflacionInteranual > baja && r.inflacionInteranual < alta);
  });

  test('el decil pobre sufre más inflación cuando los alimentos suben más que el resto', () => {
    // Es la tesis entera de la página: si la comida sube más rápido, quien
    // gasta más proporción en comida tiene una inflación efectiva mayor.
    const seriesConAlimentosAlAlza = series(1.2, 0.2);

    const pobre = calcularInflacionGrupo(
      { id: 'd1', etiqueta: 'Decil 1', pesos: pesosCanasta(1, 'limaMetropolitana') },
      seriesConAlimentosAlAlza,
    );
    const rico = calcularInflacionGrupo(
      { id: 'd10', etiqueta: 'Decil 10', pesos: pesosCanasta(10, 'limaMetropolitana') },
      seriesConAlimentosAlAlza,
    );

    assert.ok(
      pobre.inflacionInteranual > rico.inflacionInteranual,
      `decil 1 (${pobre.inflacionInteranual}) debería superar al decil 10 (${rico.inflacionInteranual})`,
    );
  });
});
