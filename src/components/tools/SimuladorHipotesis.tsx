'use client';

import { useMemo, useState } from 'react';
import { jStat } from 'jstat';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Card, MicroLabel, Tag } from '@/components/ui';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

type Distribucion = 'z' | 't';
type Cola = 'two' | 'left' | 'right';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  background: 'var(--surface-input)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius)',
  fontSize: 14,
  marginBottom: 16,
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  color: 'var(--text-muted)',
  marginBottom: 6,
};

export function SimuladorHipotesis() {
  const [dist, setDist] = useState<Distribucion>('z');
  const [df, setDf] = useState(10);
  const [cola, setCola] = useState<Cola>('two');
  const [alpha, setAlpha] = useState(0.05);
  const [calc, setCalc] = useState(1.5);

  const resultado = useMemo(() => {
    let critIzquierda: number | null = null;
    let critDerecha: number | null = null;

    if (dist === 'z') {
      if (cola === 'two') {
        critDerecha = jStat.normal.inv(1 - alpha / 2, 0, 1);
        critIzquierda = -critDerecha;
      } else if (cola === 'left') {
        critIzquierda = jStat.normal.inv(alpha, 0, 1);
      } else {
        critDerecha = jStat.normal.inv(1 - alpha, 0, 1);
      }
    } else {
      if (cola === 'two') {
        critDerecha = jStat.studentt.inv(1 - alpha / 2, df);
        critIzquierda = -critDerecha;
      } else if (cola === 'left') {
        critIzquierda = jStat.studentt.inv(alpha, df);
      } else {
        critDerecha = jStat.studentt.inv(1 - alpha, df);
      }
    }

    let textoCritico = '';
    if (cola === 'two') textoCritico = `±${critDerecha!.toFixed(3)}`;
    else if (cola === 'left') textoCritico = critIzquierda!.toFixed(3);
    else textoCritico = critDerecha!.toFixed(3);

    let rechazar = false;
    if (cola === 'two') {
      if (calc <= critIzquierda! || calc >= critDerecha!) rechazar = true;
    } else if (cola === 'left') {
      if (calc <= critIzquierda!) rechazar = true;
    } else {
      if (calc >= critDerecha!) rechazar = true;
    }

    const tipoPrueba = cola === 'two' ? 'bilateral' : cola === 'left' ? 'unilateral izquierda' : 'unilateral derecha';
    let explicacion = `Con α = ${alpha} y prueba ${tipoPrueba}, hay un ${alpha * 100}% de probabilidad de rechazar H₀ cuando es verdadera (error Tipo I).`;
    explicacion += rechazar ? ' El estadístico CAE en la región de rechazo.' : ' El estadístico NO cae en la región de rechazo.';

    const xMin = dist === 't' ? Math.min(-4, critIzquierda !== null ? critIzquierda - 1 : -4) : -4;
    const xMax = dist === 't' ? Math.max(4, critDerecha !== null ? critDerecha + 1 : 4) : 4;

    const etiquetas: number[] = [];
    const datosCurva: number[] = [];
    const datosRechazo: number[] = [];

    for (let x = xMin; x <= xMax; x += 0.1) {
      const valorX = parseFloat(x.toFixed(1));
      etiquetas.push(valorX);
      const y = dist === 'z' ? jStat.normal.pdf(valorX, 0, 1) : jStat.studentt.pdf(valorX, df);
      datosCurva.push(y);

      let enRechazo = false;
      if (cola === 'two' && (valorX <= critIzquierda! || valorX >= critDerecha!)) enRechazo = true;
      if (cola === 'left' && valorX <= critIzquierda!) enRechazo = true;
      if (cola === 'right' && valorX >= critDerecha!) enRechazo = true;
      datosRechazo.push(enRechazo ? y : 0);
    }

    const datosCalculado = etiquetas.map((x) => (Math.abs(x - calc) < 0.05 ? 0.5 : NaN));

    return { textoCritico, rechazar, explicacion, etiquetas, datosCurva, datosRechazo, datosCalculado };
  }, [dist, df, cola, alpha, calc]);

  const chartData: ChartData<'line'> = {
    labels: resultado.etiquetas,
    datasets: [
      {
        label: 'Valor Calculado',
        data: resultado.datosCalculado,
        borderColor: '#00C8E8',
        borderWidth: 4,
        pointRadius: 0,
        spanGaps: false,
      },
      {
        label: 'Región de Rechazo (α)',
        data: resultado.datosRechazo,
        backgroundColor: 'rgba(255, 71, 87, 0.5)',
        borderColor: 'transparent',
        fill: true,
        pointRadius: 0,
      },
      {
        label: dist === 'z' ? 'Distribución Z' : 'Distribución t',
        data: resultado.datosCurva,
        borderColor: '#E8EDF5',
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
      },
    ],
  };

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 400 },
    interaction: { mode: 'index', intersect: false },
    scales: {
      x: {
        title: { display: true, text: 'Valores', font: { weight: 'bold' } },
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#5B7A9A' },
      },
      y: { display: false, max: 0.5 },
    },
    plugins: {
      legend: { position: 'bottom', labels: { color: '#E8EDF5' } },
    },
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: 24 }}>
      <div>
        <label style={labelStyle}>Distribución</label>
        <select style={inputStyle} value={dist} onChange={(e) => setDist(e.target.value as Distribucion)}>
          <option value="z">Z (Normal Estándar)</option>
          <option value="t">t de Student</option>
        </select>

        {dist === 't' && (
          <>
            <label style={labelStyle}>Grados de Libertad (df)</label>
            <input
              type="number"
              min={1}
              style={inputStyle}
              value={df}
              onChange={(e) => setDf(Number(e.target.value) || 1)}
            />
          </>
        )}

        <label style={labelStyle}>Tipo de Prueba</label>
        <select style={inputStyle} value={cola} onChange={(e) => setCola(e.target.value as Cola)}>
          <option value="two">Dos Colas (Bilateral)</option>
          <option value="left">Cola Izquierda (Unilateral)</option>
          <option value="right">Cola Derecha (Unilateral)</option>
        </select>

        <label style={labelStyle}>Nivel de Significancia (α)</label>
        <select style={inputStyle} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))}>
          <option value={0.01}>0.01 (1%)</option>
          <option value={0.05}>0.05 (5%)</option>
          <option value={0.1}>0.10 (10%)</option>
        </select>

        <label style={labelStyle}>Estadístico Calculado</label>
        <input
          type="number"
          step={0.1}
          style={inputStyle}
          value={calc}
          onChange={(e) => setCalc(Number(e.target.value) || 0)}
        />

        <Card
          style={{
            textAlign: 'center',
            borderColor: resultado.rechazar ? 'var(--data-down)' : 'var(--data-up)',
          }}
        >
          <MicroLabel variant="plain">Veredicto Final</MicroLabel>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
            Valor Crítico: <strong style={{ color: 'var(--text-primary)' }}>{resultado.textoCritico}</strong>
          </p>
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-lg)',
              marginTop: 8,
              color: resultado.rechazar ? 'var(--data-down)' : 'var(--data-up)',
            }}
          >
            {resultado.rechazar ? 'Rechazar H₀' : 'No Rechazar H₀'}
          </h4>
        </Card>
      </div>

      <div>
        <div style={{ minHeight: 280 }}>
          <Line data={chartData} options={chartOptions} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 16,
              textAlign: 'center',
              padding: 12,
              background: 'var(--surface-well)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius)',
            }}
          >
            {dist === 'z' ? 'Z = (X̄ - μ₀) / (σ / √n)' : 't = (X̄ - μ₀) / (s / √n)'}
          </div>
          <Card padding={16}>
            <Tag>¿Qué significa?</Tag>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>{resultado.explicacion}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
