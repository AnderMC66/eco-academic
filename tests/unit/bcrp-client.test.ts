import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  extraerJsonBalanceado,
  indiceDeSerie,
  ultimoValor,
  valorAnterior,
  type BcrpApiResponse,
} from '@/lib/bcrp/client';

describe('extraerJsonBalanceado', () => {
  test('recorta warnings PHP o HTML anexados al final del JSON', () => {
    const raw = '{"config":{"series":[]},"periods":[]}<br /><b>Warning</b>: PHP Notice';
    assert.equal(extraerJsonBalanceado(raw), '{"config":{"series":[]},"periods":[]}');
  });

  test('ignora llaves dentro de cadenas con comillas escapadas', () => {
    const raw = '{"msg":"texto {con} \\"} llaves","ok":true}<!-- footer -->';
    assert.deepEqual(JSON.parse(extraerJsonBalanceado(raw)), { msg: 'texto {con} "} llaves', ok: true });
  });

  test('lanza error si no hay objeto JSON', () => {
    assert.throws(() => extraerJsonBalanceado('<html>Access Denied</html>'), /no contiene JSON/);
  });

  test('lanza error si el JSON está truncado', () => {
    assert.throws(() => extraerJsonBalanceado('{"config":{"series":['), /truncado/);
  });
});

describe('lectura de series BCRP', () => {
  const sample: BcrpApiResponse = {
    config: {
      series: [{ name: 'IPC (var% 12 meses)' }, { name: 'Tasa de Referencia' }],
    },
    periods: [
      { name: 'Jun.2026', values: ['2.10', '4.50'] },
      { name: 'Jul.2026', values: ['2.35', 'n.d.'] },
      { name: 'Ago.2026', values: ['n.d.', 'n.d.'] },
    ],
  };

  test('indiceDeSerie localiza la posición real en config.series', () => {
    assert.equal(indiceDeSerie(sample, 'Tasa de Referencia'), 1);
    assert.equal(indiceDeSerie(sample, 'IPC'), 0);
    assert.equal(indiceDeSerie(sample, 'Inexistente'), -1);
  });

  test('ultimoValor salta "n.d." y devuelve el último periodo numérico', () => {
    assert.deepEqual(ultimoValor(sample, 0), { indicePeriodo: 1, valor: 2.35 });
    assert.deepEqual(ultimoValor(sample, 1), { indicePeriodo: 0, valor: 4.5 });
  });

  test('valorAnterior busca el periodo numérico previo a antesDe', () => {
    assert.equal(valorAnterior(sample, 0, 1), 2.1);
    assert.equal(valorAnterior(sample, 1, 0), null);
  });
});
