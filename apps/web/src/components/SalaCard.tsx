import type { Sala } from '@escape/shared';
import { formatoPrecio } from '../lib/formato';
import { Link } from 'react-router';

type SalaCardProps = {
  sala: Sala;
};

const SalaCard = ({ sala }: SalaCardProps) => {
  return (
    <Link
      to={`/salas/${sala.id}`}
      className={'flex flex-col p-1.5 rounded-md shadow-xl bg-primary-100 w-100 min-w-100'}
    >
      <h3>{sala.nombre}</h3>
      <p>
        {sala.tematica} - Dificultad: {sala.dificultad}/5
      </p>
      <p>
        {sala.minJugadores} a {sala.maxJugadores} jugadores.
      </p>
      <p>Duración: {sala.duracionMin} minutos.</p>
      <p>{formatoPrecio.format(sala.precioPorJugador)} por jugador</p>
    </Link>
  );
};

export default SalaCard;
