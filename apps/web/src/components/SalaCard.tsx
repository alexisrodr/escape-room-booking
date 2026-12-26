import type { Sala } from '@escape/shared';
import { Link } from 'react-router';
import { formatoPrecio } from '../lib/formato';
import { Dificultad } from './Dificultad';

export function SalaCard({ sala }: { sala: Sala }) {
  return (
    <Link
      to={`/salas/${sala.id}`}
      className="block rounded-lg border border-primary-500 bg-primary-900 p-4 transition hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <h2 className="text-lg font-semibold text-white">{sala.nombre}</h2>
      <div className="mt-2">
        <Dificultad nivel={sala.dificultad} />
      </div>
      <p className="mt-3 text-sm text-slate-300">
        {sala.minJugadores}–{sala.maxJugadores} jugadores
      </p>
      <p className="mt-1 font-semibold text-brand">
        {formatoPrecio.format(sala.precioPorJugador)}{' '}
        <span className="text-sm font-normal text-slate-400">por jugador</span>
      </p>
    </Link>
  );
}
