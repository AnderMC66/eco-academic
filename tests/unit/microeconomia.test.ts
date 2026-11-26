import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { elasticidadArco, resolverMercado } from '@/lib/microeconomia';

describe('resolverMercado', () => {
  test('calcula equilibrio competitivo sin impuesto y sin pérdida de peso muerto', () => {
    const r = resolverMercado({ a: 100, b: 1, c: 20, d: 1, t: 0 });
    assert.equal(r.q0, 40);
    assert.equal(r.p0, 60);
    assert.equal(r.q, 40);
    assert.equal(r.pc, 60);
    assert.equal(r.pp, 60);
    assert.equal(r.cs, 800);
    assert.equal(r.ps, 800);
    assert.equal(r.tax, 0);
    assert.equal(r.dwl, 0);
  });

  test('un impuesto reduce cantidad, genera recaudación y pérdida de peso muerto', () => {
    const r = resolverMercado({ a: 100, b: 1, c: 20, d: 1, t: 20 });
    assert.equal(r.q, 30);
    assert.equal(r.pc, 70);
    assert.equal(r.pp, 50);
    assert.equal(r.tax, 600);
    assert.equal(r.dwl, 100);
    assert.equal(r.cs, 450);
    assert.equal(r.ps, 450);
  });

  test('cuando el impuesto supera la brecha máxima de precios, la cantidad transada es 0', () => {
    const r = resolverMercado({ a: 50, b: 1, c: 30, d: 1, t: 40 });
    assert.equal(r.q, 0);
    assert.equal(r.tax, 0);
    assert.equal(r.cs, 0);
    assert.equal(r.ps, 0);
  });
});

describe('elasticidadArco', () => {
  test('clasifica demanda elástica, inelástica y unitaria', () => {
    const elastica = elasticidadArco(100, 140, 10, 8);
    assert.ok(elastica && elastica.e > 1);
    assert.match(elastica.clase, /ELÁSTICA/);

    const inelastica = elasticidadArco(100, 105, 10, 8);
    assert.ok(inelastica && inelastica.e < 1);
    assert.match(inelastica.clase, /INELÁSTICA/);

    const unitaria = elasticidadArco(100, 120, 12, 10);
    assert.ok(unitaria && Math.abs(unitaria.e - 1) < 1e-9);
    assert.match(unitaria.clase, /UNITARIA/);
  });

  test('es simétrica frente a invertir el orden inicial/final', () => {
    const ida = elasticidadArco(100, 120, 10, 8);
    const vuelta = elasticidadArco(120, 100, 8, 10);
    assert.ok(ida && vuelta);
    assert.equal(ida.e.toFixed(8), vuelta.e.toFixed(8));
  });

  test('devuelve null si el cambio de precio es cero o hay NaN', () => {
    assert.equal(elasticidadArco(100, 120, 10, 10), null);
    assert.equal(elasticidadArco(NaN, 120, 10, 8), null);
  });
});
