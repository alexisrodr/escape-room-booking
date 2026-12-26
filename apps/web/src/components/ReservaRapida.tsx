import type { Sala } from '@escape/shared';
import { useCrearReserva } from '../hooks/useCrearReserva';
import { claseBotonPrimario } from './estilos';

function inicioDePrueba(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 1);
  d.setUTCHours(15, 0, 0, 0);
  return d.toISOString();
}

export function ReservaRapida({ sala }: { sala: Sala }) {
  const crear = useCrearReserva();

  return (
    <div className="rounded-lg border border-primary-500 bg-primary-900 p-4">
      <h2 className="mb-3 text-lg font-semibold text-white">
        Reserva de prueba
      </h2>
      <button
        type="button"
        disabled={crear.isPending}
        onClick={() =>
          crear.mutate({
            salaId: sala.id,
            jugadores: sala.minJugadores,
            inicio: inicioDePrueba(),
          })
        }
        className={claseBotonPrimario}
      >
        {crear.isPending ? 'Reservando…' : 'Reservar mañana a las 15 (UTC)'}
      </button>
      {crear.isError && (
        <p role="alert" className="mt-3 text-sm text-red-300">
          {crear.error.message}
        </p>
      )}
      {crear.isSuccess && (
        <p role="status" className="mt-3 text-sm text-emerald-300">
          Reserva #{crear.data.id} confirmada
        </p>
      )}
    </div>
  );
}
