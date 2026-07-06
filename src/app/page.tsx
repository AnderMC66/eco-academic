import { Button, Card, MicroLabel, StatBlock, Tag, TickerTape } from '@/components/ui';

export default function Home() {
  return (
    <main style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TickerTape
        items={[
          { symbol: 'PEN/USD', value: '3.71', change: '+0.08%', direction: 'up' },
          { symbol: 'BCRP TASA REF.', value: '5.25%', change: 'Sin cambio', direction: 'neutral' },
        ]}
      />
      <MicroLabel>Design system</MicroLabel>
      <h1 style={{ fontFamily: 'var(--font-display)' }}>Economía para Principiantes</h1>
      <Card cornerAccent hover>
        <StatBlock label="PBI Perú 2024" value="+3.9%" change="▲ Mejor en 5 años" direction="up" />
      </Card>
      <div style={{ display: 'flex', gap: 8 }}>
        <Tag color="#00C8E8">Macroeconomía</Tag>
        <Button variant="solid">Explorar</Button>
        <Button variant="outline">Ver más</Button>
      </div>
    </main>
  );
}
