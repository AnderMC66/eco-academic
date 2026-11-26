import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { van, tir, cambiosDeSigno, wacc, interesCompuesto } from '@/lib/finanzas';

/**
 * El valor del sitio es que la matemática esté bien. Un signo cambiado aquí
 * enseña economía mal y nada lo detectaría: la suite de Playwright solo
 * comprueba que las páginas devuelvan 200.
 */

describe('van', () => {
  test('descuenta cada flujo por su periodo, con el año 0 sin descontar', () => {
    // 1000 dentro de 1 año al 10% vale 909.09 hoy.
    assert.equal(van([0, 1000], 0.1).toFixed(2), '909.09');
  });

  test('a tasa 0 es la suma simple de los flujos', () => {
    assert.equal(van([-1000, 300, 400, 500], 0), 200);
  });

  test('el flujo del periodo 0 no se descuenta', () => {
    assert.equal(van([-1000], 0.25), -1000);
  });

  test('proyecto de referencia: -1000 y cuatro flujos al 10%', () => {
    // 300/1.1 + 400/1.21 + 500/1.331 + 600/1.4641 = 1388.7713, menos 1000.
    assert.equal(van([-1000, 300, 400, 500, 600], 0.1).toFixed(4), '388.7713');
  });
});

describe('tir', () => {
  test('la TIR anula el VAN', () => {
    const flujos = [-1000, 300, 400, 500, 600];
    const r = tir(flujos);
    assert.ok(r !== null);
    assert.ok(Math.abs(van(flujos, r!)) < 1e-6, `VAN a la TIR debería ser 0, fue ${van(flujos, r!)}`);
  });

  test('caso cerrado: -100 hoy y 110 en un año da 10%', () => {
    const r = tir([-100, 110]);
    assert.ok(r !== null);
    assert.ok(Math.abs(r! - 0.1) < 1e-6, `esperaba 0.10, obtuvo ${r}`);
  });

  test('duplicar la inversión en un año es 100%', () => {
    const r = tir([-100, 200]);
    assert.ok(r !== null);
    assert.ok(Math.abs(r! - 1) < 1e-6, `esperaba 1.0, obtuvo ${r}`);
  });

  test('sin cambio de signo no hay TIR', () => {
    assert.equal(tir([100, 200, 300]), null);
    assert.equal(tir([-100, -200, -300]), null);
  });
});

describe('cambiosDeSigno', () => {
  test('un proyecto convencional tiene exactamente un cambio', () => {
    assert.equal(cambiosDeSigno([-1000, 300, 400, 500]), 1);
  });

  test('detecta flujos no convencionales (TIR múltiple)', () => {
    assert.equal(cambiosDeSigno([-1000, 2500, -1600]), 2);
  });

  test('los ceros no cuentan como cambio de signo', () => {
    assert.equal(cambiosDeSigno([-100, 0, 0, 150]), 1);
  });
});

describe('wacc', () => {
  test('fórmula de referencia: 60/40, Re 14%, Rd 9%, Tc 30%', () => {
    // 0.6*0.14 + 0.4*0.09*0.7 = 0.084 + 0.0252 = 0.1092
    const r = wacc({ equity: 600, deuda: 400, costeEquity: 0.14, costeDeuda: 0.09, impuesto: 0.3 });
    assert.ok(r !== null);
    assert.ok(Math.abs(r!.wacc - 0.1092) < 1e-9, `esperaba 0.1092, obtuvo ${r!.wacc}`);
  });

  test('sin deuda el WACC es el costo del patrimonio', () => {
    const r = wacc({ equity: 1000, deuda: 0, costeEquity: 0.12, costeDeuda: 0.09, impuesto: 0.3 });
    assert.ok(Math.abs(r!.wacc - 0.12) < 1e-9);
    assert.equal(r!.pesoDeuda, 0);
  });

  test('sin impuestos no hay escudo fiscal', () => {
    const r = wacc({ equity: 500, deuda: 500, costeEquity: 0.1, costeDeuda: 0.08, impuesto: 0 });
    assert.equal(r!.escudoFiscal, 0);
    assert.ok(Math.abs(r!.wacc - 0.09) < 1e-9);
  });

  test('el escudo fiscal es la diferencia contra el WACC sin impuestos', () => {
    const conImpuesto = wacc({ equity: 600, deuda: 400, costeEquity: 0.14, costeDeuda: 0.09, impuesto: 0.3 })!;
    const sinImpuesto = wacc({ equity: 600, deuda: 400, costeEquity: 0.14, costeDeuda: 0.09, impuesto: 0 })!;
    assert.ok(Math.abs(sinImpuesto.wacc - conImpuesto.wacc - conImpuesto.escudoFiscal) < 1e-9);
  });

  test('empresa sin valor (E + D = 0) no tiene WACC definido', () => {
    assert.equal(wacc({ equity: 0, deuda: 0, costeEquity: 0.1, costeDeuda: 0.08, impuesto: 0.3 }), null);
  });
});

describe('interesCompuesto', () => {
  test('sin aportes es C·(1+i)^n', () => {
    const r = interesCompuesto({ capital: 1000, tasa: 0.05, periodos: 10, aporte: 0 });
    assert.equal(r.monto.toFixed(2), '1628.89');
    assert.equal(r.aportes, 0);
  });

  test('con tasa 0 los aportes se suman sin capitalizar', () => {
    const r = interesCompuesto({ capital: 1000, tasa: 0, periodos: 10, aporte: 100 });
    assert.equal(r.monto, 2000);
    assert.equal(r.interes, 0);
  });

  test('el interés es el monto menos todo lo efectivamente invertido', () => {
    const r = interesCompuesto({ capital: 1000, tasa: 0.05, periodos: 10, aporte: 100 });
    assert.ok(Math.abs(r.interes - (r.monto - r.totalInvertido)) < 1e-9);
  });
});
