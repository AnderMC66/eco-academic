export default function Loading() {
  return (
    <main className="loading-screen" style={{ minHeight: '70vh' }}>
      <div className="loading-spinner" aria-hidden="true" />
      Cargando…
    </main>
  );
}
