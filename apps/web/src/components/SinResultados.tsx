import { claseBotonPrimario } from './estilos';

export function SinResultados({ onLimpiar }: { onLimpiar: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-primary-500 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-white">
        No encontramos salas con esos filtros
      </h2>
      <p className="mt-1 text-sm text-slate-300">
        Probá con otra dificultad o con menos jugadores.
      </p>
      <button
        type="button"
        onClick={onLimpiar}
        className={`mt-4 ${claseBotonPrimario}`}
      >
        Limpiar filtros
      </button>
    </div>
  );
}
