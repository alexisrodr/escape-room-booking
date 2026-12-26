import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Cargando } from '../components/Cargando';
import { ErrorMensaje } from '../components/ErrorMensaje';
import { claseEnlace } from '../components/estilos';
import { useReservas } from '../hooks/useReservas';
import { useSalas } from '../hooks/useSalas';
import { formatoFechaHora, formatoPrecio } from '../lib/formato';

export function MisReservasPage() {
  const reservas = useReservas();
  const salas = useSalas();

  const salasPorId = new Map((salas.data ?? []).map((s) => [s.id, s] as const));

  let contenido: ReactNode;
  if (reservas.isPending) {
    contenido = <Cargando />;
  } else if (reservas.isError) {
    contenido = (
      <ErrorMensaje
        titulo="No pudimos cargar tus reservas"
        mensaje={reservas.error.message}
        onReintentar={() => void reservas.refetch()}
      />
    );
  } else if (reservas.data.length === 0) {
    contenido = (
      <div className="rounded-lg border border-dashed border-primary-500 px-6 py-12 text-center">
        <p className="text-slate-300">Todavía no tenés reservas.</p>
        <Link to="/salas" className={`mt-2 inline-block ${claseEnlace}`}>
          Ver las salas
        </Link>
      </div>
    );
  } else {
    contenido = (
      <ul className="space-y-3">
        {reservas.data.map((r) => (
          <li
            key={r.id}
            className="rounded-lg border border-primary-500 bg-primary-900 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-white">
                  {salasPorId.get(r.salaId)?.nombre ?? `Sala #${r.salaId}`}
                </h2>
                <p className="text-sm text-slate-300">
                  {formatoFechaHora(r.inicio)}
                </p>
                <p className="text-sm text-slate-300">
                  {r.jugadores} {r.jugadores === 1 ? 'jugador' : 'jugadores'}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="font-semibold text-brand">
                  {formatoPrecio.format(r.precioTotal)}
                </p>
                <span className="rounded-full border border-brand px-2 py-0.5 text-xs capitalize text-brand">
                  {r.estado}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-white">Mis reservas</h1>
      {contenido}
    </section>
  );
}
