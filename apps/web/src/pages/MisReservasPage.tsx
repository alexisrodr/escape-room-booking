import type { ReactNode } from "react";
import { Cargando } from "../components/Cargando";
import { ErrorMensaje } from "../components/ErrorMensaje";
import { useReservas } from "../hooks/useReservas";
import { Link } from "react-router";
import { formatoFechaHora, formatoPrecio } from "../lib/formato";
import { useSalas } from "../hooks/useSalas";



export const MisReservasPage = () => {

  const reservas = useReservas();
  const salas = useSalas();

  // id → sala, para mostrar el nombre sin buscar en el array por cada reserva
  const salasPorId = new Map((salas.data ?? []).map((s) => [s.id, s] as const));



  let contenido: ReactNode;

    if (reservas.isPending) {
      contenido = <Cargando />;
    } else if (reservas.isError) {
      contenido = (
        <ErrorMensaje mensaje={reservas.error.message} onReintentar={() => void reservas.refetch()} />
      );
    } else if (reservas.data.length === 0) {
      contenido = (
        <div className="py-12 text-center">
          <p className="text-slate-400">Todavía no tenés reservas.</p>
          <Link to="/salas" className="mt-4 inline-block text-indigo-600 underline">
            Ver las salas
          </Link>;
        </div>
      )
    } else {
      contenido = (
        <ul className="space-y-3">
          {reservas.data.map((r) => (
            <li key={r.id} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold">
                    {salasPorId.get(r.salaId)?.nombre ?? `Sala #${r.salaId}`}
                  </h2>
                  <p className="text-sm text-slate-600">{formatoFechaHora(r.inicio)}</p>
                  <p className="text-sm text-slate-600">
                    {r.jugadores} {r.jugadores === 1 ? 'jugador' : 'jugadores'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatoPrecio.format(r.precioTotal)}</p>
                  <p className="text-sm capitalize text-slate-600">{r.estado}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      );
    }
  return (
    <main>
      <h1 className="mb-4 text-2xl font-bold">Mis reservas</h1>
      {contenido}
    </main>
  )
}
