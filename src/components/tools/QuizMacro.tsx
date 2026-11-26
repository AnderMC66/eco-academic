'use client';

import { useState } from 'react';
import { Card, Button } from '@/components/ui';

interface Pregunta {
  texto: string;
  opciones: { texto: string; correcta: boolean }[];
  explicacion: string;
}

type BancoId = 'macro' | 'micro' | 'estadistica' | 'conductual';

const BANCOS: Record<BancoId, { label: string; preguntas: Pregunta[] }> = {
  macro: {
    label: 'Macroeconomía',
    preguntas: [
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
        texto: 'Cuando el banco central sube la tasa de interés de referencia, busca:',
        opciones: [
          { texto: 'Reducir la inflación enfriando el crédito', correcta: true },
          { texto: 'Aumentar el empleo de inmediato', correcta: false },
          { texto: 'Expandir el gasto público', correcta: false },
          { texto: 'Depreciar la moneda local', correcta: false },
        ],
        explicacion: 'Subir la tasa de interés encarece el crédito, modera el consumo/inversión y contiene la inflación.',
      },
      {
        texto: 'La curva de Phillips clásica muestra la relación inversa de corto plazo entre:',
        opciones: [
          { texto: 'PIB e inflación', correcta: false },
          { texto: 'Tipo de cambio y exportaciones', correcta: false },
          { texto: 'Desempleo e inflación', correcta: true },
          { texto: 'Ahorro e inversión', correcta: false },
        ],
        explicacion: 'En el corto plazo, un menor desempleo suele asociarse con presiones salariales y mayor inflación.',
      },
      {
        texto: 'Si la propensión marginal a consumir (PMC) aumenta, el multiplicador del gasto:',
        opciones: [
          { texto: 'Aumenta', correcta: true },
          { texto: 'Disminuye', correcta: false },
          { texto: 'Permanece constante', correcta: false },
          { texto: 'Se vuelve negativo', correcta: false },
        ],
        explicacion: 'Cuanto mayor proporción del ingreso adicional se gasta en cada ronda, mayor es el efecto multiplicador.',
      },
    ],
  },
  micro: {
    label: 'Microeconomía',
    preguntas: [
      {
        texto: 'Si un bien tiene demanda inelástica (|E| < 1) y la empresa sube el precio:',
        opciones: [
          { texto: 'El ingreso total aumenta', correcta: true },
          { texto: 'El ingreso total disminuye', correcta: false },
          { texto: 'La cantidad demandada cae a cero', correcta: false },
          { texto: 'El excedente del consumidor aumenta', correcta: false },
        ],
        explicacion: 'La caída porcentual de la cantidad es menor que el alza porcentual del precio, por lo que P×Q sube.',
      },
      {
        texto: 'Un impuesto por unidad en un mercado competitivo genera pérdida de peso muerto porque:',
        opciones: [
          { texto: 'El Estado malgasta la recaudación', correcta: false },
          { texto: 'Desaparecen transacciones mutuamente beneficiosas entre compradores y vendedores', correcta: true },
          { texto: 'La demanda se vuelve perfectamente elástica', correcta: false },
          { texto: 'Los costos fijos aumentan', correcta: false },
        ],
        explicacion: 'La brecha entre precio pagado y precio recibido reduce la cantidad transada por debajo del óptimo.',
      },
      {
        texto: 'El costo de oportunidad de estudiar una maestría durante dos años es:',
        opciones: [
          { texto: 'Solo el valor de la matrícula y libros', correcta: false },
          { texto: 'La matrícula más el ingreso laboral al que renuncias por estudiar', correcta: true },
          { texto: 'Cero si obtienes una beca completa', correcta: false },
          { texto: 'El salario promedio de tu país', correcta: false },
        ],
        explicacion: 'El costo de oportunidad incluye todo lo sacrificado: desembolso directo y la mejor alternativa dejada de lado.',
      },
    ],
  },
  estadistica: {
    label: 'Estadística',
    preguntas: [
      {
        texto: 'Obtener un valor-p = 0.02 con un nivel de significancia α = 0.05 significa:',
        opciones: [
          { texto: 'Que la hipótesis nula es 98% falsa', correcta: false },
          { texto: 'Que se rechaza H₀ al 5% de significancia', correcta: true },
          { texto: 'Que el tamaño del efecto es grande', correcta: false },
          { texto: 'Que no hubo error muestral', correcta: false },
        ],
        explicacion: 'Cuando p < α rechazamos H₀; el valor-p no mide la probabilidad de que H₀ sea cierta ni el tamaño práctico del efecto.',
      },
      {
        texto: 'Si duplicas el tamaño de la muestra (de n a 4n), el error estándar de la media:',
        opciones: [
          { texto: 'Se reduce a la mitad', correcta: true },
          { texto: 'Se reduce a la cuarta parte', correcta: false },
          { texto: 'Se duplica', correcta: false },
          { texto: 'No cambia', correcta: false },
        ],
        explicacion: 'Como SE = s / √n, cuadruplicar n divide el error estándar entre √4 = 2.',
      },
      {
        texto: 'Correlación alta entre dos series macroeconómicas implica:',
        opciones: [
          { texto: 'Causalidad directa de X hacia Y', correcta: false },
          { texto: 'Asociación lineal, que puede deberse a una tercera variable o tendencia común', correcta: true },
          { texto: 'Ausencia de sesgo de variable omitida', correcta: false },
          { texto: 'Estacionariedad garantizada', correcta: false },
        ],
        explicacion: 'Correlación no implica causalidad: en series de tiempo es frecuente la correlación espuria.',
      },
    ],
  },
  conductual: {
    label: 'Economía Conductual',
    preguntas: [
      {
        texto: 'Según la Teoría de las Perspectivas (Kahneman y Tversky), perder S/ 100:',
        opciones: [
          { texto: 'Duele igual que la alegría de ganar S/ 100', correcta: false },
          { texto: 'Duele aproximadamente el doble que la alegría de ganar S/ 100', correcta: true },
          { texto: 'Solo importa si cambia la riqueza total', correcta: false },
          { texto: 'No influye en decisiones financieras', correcta: false },
        ],
        explicacion: 'La aversión a la pérdida hace que las pérdidas pesen mucho más que ganancias equivalentes.',
      },
      {
        texto: 'Un "nudge" (empujón) en arquitectura de decisiones se caracteriza por:',
        opciones: [
          { texto: 'Prohibir las alternativas menos saludables', correcta: false },
          { texto: 'Aplicar multas o impuestos elevados', correcta: false },
          { texto: 'Orientar la decisión manteniendo intacta la libertad de elegir', correcta: true },
          { texto: 'Ocultar información al consumidor', correcta: false },
        ],
        explicacion: 'Los nudges cambian el contexto (por ejemplo, la opción por defecto) sin prohibir opciones ni imponer sanciones.',
      },
      {
        texto: 'El "efecto dotación" describe la tendencia a:',
        opciones: [
          { texto: 'Valorar más un bien simplemente porque ya lo poseemos', correcta: true },
          { texto: 'Preferir pagos inmediatos sobre pagos futuros', correcta: false },
          { texto: 'Seguir la opinión de la mayoría', correcta: false },
          { texto: 'Ahorrar automáticamente el aguinaldo', correcta: false },
        ],
        explicacion: 'Exigimos un precio mayor para ceder algo nuestro que el que estaríamos dispuestos a pagar por adquirirlo.',
      },
    ],
  },
};

export function QuizMacro() {
  const [banco, setBanco] = useState<BancoId>('macro');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [aciertos, setAciertos] = useState(0);
  const [terminado, setTerminado] = useState(false);

  const preguntas = BANCOS[banco].preguntas;
  const pregunta = preguntas[index];

  function cambiarBanco(nuevo: BancoId) {
    setBanco(nuevo);
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setAciertos(0);
    setTerminado(false);
  }

  function handleComprobar() {
    if (selected === null) return;
    setChecked(true);
    if (pregunta.opciones[selected].correcta) {
      setAciertos((a) => a + 1);
    }
  }

  function handleSiguiente() {
    if (index + 1 >= preguntas.length) {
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

  const seleccionCorrecta = selected !== null && pregunta.opciones[selected].correcta;

  return (
    <Card style={{ background: 'var(--surface-well)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }} role="group" aria-label="Tema del quiz">
        {(Object.keys(BANCOS) as BancoId[]).map((id) => (
          <Button
            key={id}
            size="sm"
            variant={banco === id ? 'solid' : 'outline'}
            aria-pressed={banco === id}
            onClick={() => cambiarBanco(id)}
          >
            {BANCOS[id].label}
          </Button>
        ))}
      </div>

      {terminado ? (
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 8 }}>
            Resultado ({BANCOS[banco].label}): {aciertos} / {preguntas.length}
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
            {aciertos === preguntas.length
              ? '¡Dominio completo de este bloque!'
              : 'Puedes reintentar o probar otro tema arriba.'}
          </p>
          <Button variant="outline" onClick={handleReiniciar}>
            Reintentar
          </Button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Pregunta {index + 1} de {preguntas.length}
            </p>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--brand)' }}>
              {aciertos} aciertos
            </span>
          </div>

          <div
            aria-hidden="true"
            style={{
              height: 4,
              background: 'var(--surface-card)',
              borderRadius: 'var(--radius-pill)',
              marginBottom: 14,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${((index + (checked ? 1 : 0)) / preguntas.length) * 100}%`,
                background: 'var(--brand)',
                transition: 'width 0.25s ease',
              }}
            />
          </div>

          <h5 style={{ fontWeight: 700, marginBottom: 12 }}>{pregunta.texto}</h5>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
            {pregunta.opciones.map((opcion, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name={`pregunta-${banco}-${index}`}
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
                {index + 1 >= preguntas.length ? 'Ver resultado' : 'Siguiente'}
              </Button>
            )}
          </div>

          {checked && (
            <div
              role="status"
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
        </>
      )}
    </Card>
  );
}
