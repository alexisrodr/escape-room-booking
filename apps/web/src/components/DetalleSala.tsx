import type { ReactNode } from 'react';
import { useSala } from '../hooks/useSala';
import { formatoPrecio } from '../lib/formato';
import { ErrorMensaje } from './ErrorMensaje';

type DetalleSalaProps = {
  id: number;
  onCerrar: () => void;
};

export function DetalleSala({ id, onCerrar }: DetalleSalaProps) {
  const { data: sala, isPending, isError, error, refetch } = useSala(id);

  let contenido: ReactNode;

  if (isPending) {
    contenido = (
      <div className="space-y-2">
        <div className="h-6 w-1/3 animate-pulse rounded bg-primary-500" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-primary-500" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-primary-500" />
      </div>
    );
  } else if (isError) {
    contenido = (
      <ErrorMensaje
        titulo="No pudimos cargar el detalle"
        mensaje={error.message}
        onReintentar={() => refetch()}
      />
    );
  } else {
    contenido = (
      <>
        <h2 className="text-xl font-semibold">{sala.nombre}</h2>
        <p className="text-sm text-slate-400">
          {sala.tematica} · Dificultad {sala.dificultad}/5
        </p>
        <p className="mt-2 text-sm">
          De {sala.minJugadores} a {sala.maxJugadores} jugadores. Cada turno
          dura {sala.duracionMin} min y la sala se resetea en {sala.reseteoMin}{' '}
          min.
        </p>
        <p className="mt-2 font-medium">
          {formatoPrecio.format(sala.precioPorJugador)} por jugador
        </p>
      </>
    );
  }

  return (
    <aside className="mt-6 rounded-xl bg-primary-900 p-4">
      {contenido}
      <button
        type="button"
        onClick={onCerrar}
        className="mt-3 rounded-lg border border-primary-500 bg-primary-100 px-3 py-1 text-sm hover:bg-primary-500"
      >
        Cerrar
      </button>
    </aside>
  );
}
