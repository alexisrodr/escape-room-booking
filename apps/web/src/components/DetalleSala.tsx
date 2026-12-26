import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { useSala } from '../hooks/useSala';
import { formatoPrecio } from '../lib/formato';
import { Dificultad } from './Dificultad';
import { ErrorMensaje } from './ErrorMensaje';
import { claseEnlace } from './estilos';
import { FormularioReserva } from './FormularioReserva';

function Dato({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-primary-500 bg-primary-900 p-4">
      <dt className="text-sm text-slate-400">{etiqueta}</dt>
      <dd className="mt-1 text-lg font-semibold text-white">{children}</dd>
    </div>
  );
}

export function DetalleSala({ id }: { id: number }) {
  const consulta = useSala(id);

  const volver = (
    <Link to="/salas" className={claseEnlace}>
      ← Volver a las salas
    </Link>
  );

  if (consulta.isPending) {
    return (
      <div className="space-y-4">
        {volver}
        <div role="status" className="animate-pulse space-y-4">
          <span className="sr-only">Cargando sala…</span>
          <div className="h-8 w-2/3 rounded bg-primary-900" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((n) => (
              <div key={n} className="h-20 rounded-lg bg-primary-900" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (consulta.isError) {
    return (
      <div className="space-y-4">
        {volver}
        <ErrorMensaje
          titulo="No pudimos cargar la sala"
          mensaje={consulta.error.message}
          onReintentar={() => void consulta.refetch()}
        />
      </div>
    );
  }

  const sala = consulta.data;

  return (
    <div className="space-y-6">
      {volver}
      <h1 className="text-3xl font-bold text-white">{sala.nombre}</h1>

      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Dato etiqueta="Dificultad">
          <Dificultad nivel={sala.dificultad} />
        </Dato>
        <Dato etiqueta="Jugadores">
          {sala.minJugadores}–{sala.maxJugadores}
        </Dato>
        <Dato etiqueta="Duración">{sala.duracionMin} min</Dato>
        <Dato etiqueta="Por jugador">
          <span className="text-brand">
            {formatoPrecio.format(sala.precioPorJugador)}
          </span>
        </Dato>
      </dl>
      <FormularioReserva sala={sala} />
    </div>
  );
}
