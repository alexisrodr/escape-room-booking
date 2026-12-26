export function Cargando() {
  return (
    <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Cargando…</span>
      {[0, 1, 2].map((n) => (
        <div
          key={n}
          className="h-40 animate-pulse rounded-lg border border-primary-500 bg-primary-900"
        />
      ))}
    </div>
  );
}
