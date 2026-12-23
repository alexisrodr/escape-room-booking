import type { Sala } from '@escape/shared';

type SalaCardProps = {
  sala: Sala;
  seleccionada: boolean;
  onSeleccionar: (id: number) => void;
};

const formatoPrecio = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});
//flex
const SalaCard = ({ sala, seleccionada, onSeleccionar }: SalaCardProps) => {
  return (
    <article className={seleccionada ? 'flex flex-col p-1.5 rounded-md bg-neutral-100 border-black' : 'flex flex-col p-1.5 rounded-md bg-white shadow-sm'}>
      <h3>{sala.nombre}</h3>
      <p>
        {sala.tematica} - Dificultad: {sala.dificultad}/5
      </p>
      <p>
        {sala.minJugadores} a {sala.maxJugadores} jugadores.
      </p>
      <p>Duración: {sala.duracionMin} minutos.</p>
      <p>{formatoPrecio.format(sala.precioPorJugador)} por jugador</p>
      <button type="button" onClick={() => onSeleccionar(sala.id)}>
        Ver detalle
      </button>
    </article>
  );
};

export default SalaCard;
