import type { Reserva } from '@escape/shared';
import { useState } from 'react';
import { useCancelarReserva } from '../hooks/useCancelarReserva';
import { formatoFechaHora, formatoPrecio } from '../lib/formato';
import {
  claseBotonPeligro,
  claseBotonPrimario,
  claseBotonSecundario,
} from './estilos';

type Props = {
  reserva: Reserva;
  nombreSala: string;
};

export function ReservaItem({ reserva, nombreSala }: Props) {
  // Cada fila tiene su propia mutación: así "Cancelando…" afecta solo a esa fila.
  const cancelar = useCancelarReserva();
  const [confirmando, setConfirmando] = useState(false);

  const cancelada = reserva.estado === 'cancelada';

  return (
    <li
      className={`rounded-lg border border-primary-500 p-4 ${
        cancelada ? 'bg-surface' : 'bg-primary-900'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2
            className={`font-semibold ${cancelada ? 'text-slate-300' : 'text-white'}`}
          >
            {nombreSala}
          </h2>
          <p className="text-sm text-slate-300">
            {formatoFechaHora(reserva.inicio)}
          </p>
          <p className="text-sm text-slate-300">
            {reserva.jugadores}{' '}
            {reserva.jugadores === 1 ? 'jugador' : 'jugadores'}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <p
            className={`font-semibold ${
              cancelada ? 'text-slate-400 line-through' : 'text-brand'
            }`}
          >
            {formatoPrecio.format(reserva.precioTotal)}
          </p>
          <span
            className={`w-fit rounded-full border px-2 py-0.5 text-xs capitalize ${
              cancelada
                ? 'border-slate-400 text-slate-400'
                : 'border-brand text-brand'
            }`}
          >
            {reserva.estado}
          </span>
        </div>
      </div>

      {!cancelada && (
        <div className="mt-4 border-t border-primary-500 pt-4">
          {confirmando ? (
            <div
              role="group"
              aria-label="Confirmar cancelación"
              className="flex flex-wrap items-center gap-3"
            >
              <p className="text-sm text-slate-200">¿Cancelar esta reserva?</p>
              <button
                type="button"
                disabled={cancelar.isPending}
                onClick={() => cancelar.mutate(reserva.id)}
                className={claseBotonPeligro}
              >
                {cancelar.isPending ? 'Cancelando…' : 'Sí, cancelar'}
              </button>
              <button
                type="button"
                disabled={cancelar.isPending}
                onClick={() => {
                  cancelar.reset();
                  setConfirmando(false);
                }}
                className={claseBotonPrimario}
              >
                No, volver
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmando(true)}
              className={claseBotonSecundario}
            >
              Cancelar reserva
            </button>
          )}

          {cancelar.isError && (
            <p role="alert" className="mt-3 text-sm text-red-300">
              {cancelar.error.message}
            </p>
          )}
        </div>
      )}
    </li>
  );
}
