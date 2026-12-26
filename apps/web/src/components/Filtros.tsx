import type { RefObject } from 'react';
import { claseBotonPrimario, claseCampo, claseEtiqueta } from './estilos';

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
    <section
      aria-label="Filtros"
      className="grid gap-4 rounded-lg border border-primary-500 bg-primary-900 p-4 sm:grid-cols-3"
    >
      <div>
        <label htmlFor="filtro-texto" className={claseEtiqueta}>
          Buscar
        </label>
        <input
          ref={inputRef}
          id="filtro-texto"
          type="search"
          placeholder="Nombre de la sala"
          className={claseCampo}
          value={texto}
          onChange={(e) => onTexto(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="filtro-dificultad" className={claseEtiqueta}>
          Dificultad
        </label>
        <select
          id="filtro-dificultad"
          className={claseCampo}
          value={dificultad}
          onChange={(e) =>
            onDificultad(
              e.target.value === 'todas' ? 'todas' : Number(e.target.value),
            )
          }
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
      </div>

      <div>
        <label htmlFor="filtro-jugadores" className={claseEtiqueta}>
          Jugadores
        </label>
        <input
          id="filtro-jugadores"
          type="number"
          className={claseCampo}
          value={jugadores}
          onChange={(e) => onJugadores(e.target.value)}
          min={1}
        />
      </div>
      <div>
        <button
          type="button"
          onClick={onLimpiar}
          className={claseBotonPrimario}
        >
          Limpiar filtros
        </button>
      </div>
    </section>
  );
};
