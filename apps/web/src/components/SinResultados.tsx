type SinResultadosProps = {
  onLimpiar: () => void;
};

export function SinResultados({ onLimpiar }: SinResultadosProps) {
  return (
    <div className="rounded-xl bg-primary-900 p-4">
      <p>Ninguna sala coincide con los filtros.</p>
      <button
        type="button"
        onClick={onLimpiar}
        className="mt-2 text-sm underline hover:text-slate-600"
      >
        Limpiar filtros
      </button>
    </div>
  );
}
