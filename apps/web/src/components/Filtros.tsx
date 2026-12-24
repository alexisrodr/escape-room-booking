import type { RefObject } from 'react';

type FiltrosProps = {
  texto: string;
  dificultad: number | 'todas';
  jugadores: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onTexto: (valor: string) => void;
  onDificultad: (valor: number | 'todas') => void;
  onJugadores: (valor: string) => void;
  onLimpiar: () => void;
};

export const Filtros = ({
  texto,
  dificultad,
  jugadores,
  inputRef,
  onTexto,
  onDificultad,
  onJugadores,
  onLimpiar,
}: FiltrosProps) => {
  return (
    <div className="grid grid-cols-4 px-15 py-4 mx-auto my-5 bg-primary-900 rounded-3xl w-200 justify-center items-center place-items-center">
      <input
        ref={inputRef}
        id="search"
        type="text"
        placeholder="Buscar"
        value={texto}
        onChange={(e) => onTexto(e.target.value)}
        className="mx-3"
      />
      <select
        name="dificultad"
        value={dificultad}
        onChange={(e) =>
          onDificultad(
            e.target.value === 'todas' ? 'todas' : Number(e.target.value),
          )
        }
        className="bg-primary-900 mx-3"
      >
        <option value="todas" selected>
          Todas
        </option>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
      <input
        type="number"
        min={1}
        placeholder="Jugadores"
        value={jugadores}
        onChange={(e) => onJugadores(e.target.value)}
        className="mx-3"
      />
      <button
        type="button"
        onClick={onLimpiar}
        className="rounded-lg border  border-primary-500 bg-primary-100 px-3 py-2 text-sm hover:bg-primary-500"
      >
        Limpiar filtros
      </button>
    </div>
  );
};
