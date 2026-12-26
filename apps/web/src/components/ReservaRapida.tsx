import type { Sala } from '@escape/shared';
import { useCrearReserva } from '../hooks/useCrearReserva';

function inicioDePrueba(): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 1);
  d.setUTCHours(15, 0, 0, 0);
  return d.toISOString(); // UTC, como exige el esquema
}

export function ReservaRapida({ sala }: { sala: Sala }) {
  const crear = useCrearReserva();

  return (
    <div className="mt-4">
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
        className="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {crear.isPending ? 'Reservando…' : 'Reserva de prueba'}
      </button>
      {crear.isError && (
        <p role="alert" className="mt-2 text-red-600">
          {crear.error.message}
        </p>
      )}
      {crear.isSuccess && (
        <p className="mt-2 text-green-700">Reserva #{crear.data.id} confirmada</p>
      )}
    </div>
  );
}