import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Cargando } from '../components/Cargando';
import { ErrorMensaje } from '../components/ErrorMensaje';
import { claseEnlace } from '../components/estilos';
import { useReservas } from '../hooks/useReservas';
import { useSalas } from '../hooks/useSalas';
import { ReservaItem } from '../components/ReservaItem';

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
          <ReservaItem
            key={r.id}
            reserva={r}
            nombreSala={salasPorId.get(r.salaId)?.nombre ?? `Sala #${r.salaId}`}
          />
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
