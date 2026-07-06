'use client';

import { useState } from 'react';
import { Card, Button } from '@/components/ui';

interface Pregunta {
  texto: string;
  opciones: { texto: string; correcta: boolean }[];
  explicacion: string;
}

const PREGUNTAS: Pregunta[] = [
  {
    texto: '¿Qué mide el PIB?',
    opciones: [
      { texto: 'El ingreso total del gobierno', correcta: false },
      { texto: 'El valor total de bienes y servicios finales producidos', correcta: true },
      { texto: 'La inflación acumulada', correcta: false },
      { texto: 'El desempleo del país', correcta: false },
    ],
    explicacion: 'El PIB mide la producción total de bienes y servicios finales en un período.',
  },
  {
    texto: 'Cuando el banco central sube la tasa de interés, busca:',
    opciones: [
      { texto: 'Reducir la inflación', correcta: true },
      { texto: 'Aumentar el empleo', correcta: false },
      { texto: 'Subir el PIB', correcta: false },
      { texto: 'Depreciar la moneda', correcta: false },
    ],
    explicacion: 'Subir la tasa de interés encarece el crédito, reduce el consumo y frena la inflación.',
  },
  {
    texto: 'La curva de Phillips muestra la relación inversa entre:',
    opciones: [
      { texto: 'PIB e inflación', correcta: false },
      { texto: 'Tipo de cambio y exportaciones', correcta: false },
      { texto: 'Desempleo e inflación', correcta: true },
      { texto: 'Ahorro e inversión', correcta: false },
    ],
    explicacion: 'La curva de Phillips clásica muestra que menor desempleo se asocia con mayor inflación.',
  },
];

export function QuizMacro() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [aciertos, setAciertos] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const pregunta = PREGUNTAS[index];

  function handleComprobar() {
    if (selected === null) return;
    setChecked(true);
    if (pregunta.opciones[selected].correcta) {
      setAciertos((a) => a + 1);
    }
  }

  function handleSiguiente() {
    if (index + 1 >= PREGUNTAS.length) {
      setTerminado(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setChecked(false);
  }

  function handleReiniciar() {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setAciertos(0);
    setTerminado(false);
  }

  if (terminado) {
    return (
      <Card style={{ textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 8 }}>
          Resultado: {aciertos} / {PREGUNTAS.length}
        </h3>
        <Button variant="outline" onClick={handleReiniciar}>
          Reintentar
        </Button>
      </Card>
    );
  }

  const seleccionCorrecta = selected !== null && pregunta.opciones[selected].correcta;

  return (
    <Card style={{ background: 'var(--surface-well)' }}>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
        Pregunta {index + 1} de {PREGUNTAS.length}
      </p>
      <h5 style={{ fontWeight: 700, marginBottom: 12 }}>{pregunta.texto}</h5>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {pregunta.opciones.map((opcion, i) => (
          <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
            <input
              type="radio"
              name={`pregunta-${index}`}
              checked={selected === i}
              onChange={() => setSelected(i)}
              disabled={checked}
            />
            {opcion.texto}
          </label>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12 }}>
        {!checked ? (
          <Button variant="outline" onClick={handleComprobar}>
            Comprobar
          </Button>
        ) : (
          <Button variant="solid" onClick={handleSiguiente}>
            {index + 1 >= PREGUNTAS.length ? 'Ver resultado' : 'Siguiente'}
          </Button>
        )}
      </div>

      {checked && (
        <div
          style={{
            marginTop: 12,
            fontWeight: 700,
            color: seleccionCorrecta ? 'var(--data-up)' : 'var(--data-down)',
          }}
        >
          {seleccionCorrecta ? '✓ ¡Correcto!' : '✗ Incorrecto.'}
          <span style={{ display: 'block', fontWeight: 400, fontSize: 13, color: 'var(--text-muted)' }}>
            {pregunta.explicacion}
          </span>
        </div>
      )}
      {selected === null && !checked && (
        <p style={{ marginTop: 8, fontSize: 12, color: 'var(--accent)' }}>Selecciona una opción primero.</p>
      )}
    </Card>
  );
}
