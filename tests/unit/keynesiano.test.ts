import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { simularMultiplicador } from '@/lib/keynesiano';

describe('simularMultiplicador', () => {
  test('calcula k = 1 / (1 - PMC*(1 - t)) y el impacto total', () => {
    // PMC = 0.8, t = 0.25 => PMC*(1-t) = 0.6 => k = 1 / 0.4 = 2.5
    const r = simularMultiplicador({ pmc: 0.8, t: 0.25, deltaG: 1000, deltaI: 0, pibBase: 100000 });
    assert.equal(r.multiplicador.toFixed(4), '2.5000');
    assert.equal(r.impactoTotal.toFixed(2), '2500.00');
    assert.equal(r.recaudacionInducida.toFixed(2), '625.00');
    assert.equal(r.pibFinal.toFixed(2), '102500.00');
  });

  test('la suma de rondas crece de forma monótona y nunca supera al impacto total', () => {
    const r = simularMultiplicador({ pmc: 0.75, t: 0.18, deltaG: 1000, deltaI: 500, pibBase: 50000 }, 8);
    assert.equal(r.rondas.length, 8);
    assert.equal(r.rondas[0].gastoRonda, 1500);
    for (let i = 1; i < r.rondas.length; i++) {
      assert.ok(r.rondas[i].gastoRonda < r.rondas[i - 1].gastoRonda);
      assert.ok(r.rondas[i].acumulado > r.rondas[i - 1].acumulado);
    }
    assert.ok(r.rondas[7].acumulado < r.impactoTotal);
  });

  test('con PMC = 0 el multiplicador es 1', () => {
    const r = simularMultiplicador({ pmc: 0, t: 0.2, deltaG: 400, deltaI: 100, pibBase: 10000 });
    assert.equal(r.multiplicador, 1);
    assert.equal(r.impactoTotal, 500);
  });
});
