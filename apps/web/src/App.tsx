import type { Sala } from '@escape/shared';
import SalaCard from './components/SalaCard';
import { salasDemo } from './data/salas';
import { useEffect, useRef, useState } from 'react';
import { Filtros } from './components/Filtros';
import { Reloj } from './components/Reloj';
import { useDebouncedValue } from './hooks/useDebouncedValue';

function App() {
  const [seleccionada, setSeleccionada] = useState<Sala | null>(null);
  const [texto, setTexto] = useState('');
  const [dificultad, setDificultad] = useState<number | 'todas'>('todas');
  const [jugadores, setJugadores] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const textoRetrasado = useDebouncedValue(texto, 300);

  const [mostrarReloj, setMostrarReloj] = useState(true);

  const salasFiltradas = salasDemo.filter((sala) => {
    const coincideTexto = sala.nombre
      .toLowerCase()
      .includes(textoRetrasado.trim().toLowerCase());
    const coincideDificultad =
      dificultad === 'todas' || sala.dificultad === dificultad;
    const cantidad = Number(jugadores);
    const coincideJugadores =
      jugadores === '' ||
      (cantidad >= sala.minJugadores && cantidad <= sala.maxJugadores);
    return coincideTexto && coincideDificultad && coincideJugadores;
  });

  // Foco inicial en el campo de búsqueda.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Sincroniza el título de la pestaña con la cantidad de salas visibles.
  useEffect(() => {
    document.title = `Salas (${salasFiltradas.length}) | Escape Room Booking`;
  }, [salasFiltradas.length]);

  function seleccionar(id: number) {
    setSeleccionada(salasDemo.find((s) => s.id === id) ?? null);
  }

  function limpiarFiltros() {
    setTexto('');
    setDificultad('todas');
    setJugadores('');
    inputRef.current?.focus();
  }

  return (
    <main>
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Salas de escape</h1>
        <div className="flex items-center gap-3">
          {mostrarReloj && <Reloj />}
          <button
            type="button"
            onClick={() => setMostrarReloj((visible) => !visible)}
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm hover:bg-slate-100 hover:text-black"
          >
            {mostrarReloj ? 'Ocultar reloj' : 'Mostrar reloj'}
          </button>
        </div>
      </header>

      <Filtros
        texto={texto}
        dificultad={dificultad}
        jugadores={jugadores}
        inputRef={inputRef}
        onTexto={setTexto}
        onDificultad={setDificultad}
        onJugadores={setJugadores}
        onLimpiar={limpiarFiltros}
      />
      <p className="mb-4 text-sm text-slate-400 text-center">
        Mostrando {salasFiltradas.length} de {salasDemo.length} salas
      </p>

      {salasFiltradas.length > 0 ? (
        <section className="grid gap-1.5 grid-cols-3 place-items-center">
          {salasFiltradas.map((s) => (
            <SalaCard
              key={s.id}
              sala={s}
              seleccionada={seleccionada?.id === s.id}
              onSeleccionar={seleccionar}
            />
          ))}
        </section>
      ) : (
        <p>Ninguna sala coincide con los filtros.</p>
      )}
      {seleccionada && (
        <aside className="mt-6 mx-auto rounded-xl bg-primary-900 p-4 w-100 items-center justify-center">
          <h2 className="text-xl font-semibold">{seleccionada.nombre}</h2>
          <p className="mt-1 text-sm">
            Cada turno dura {seleccionada.duracionMin} min y la sala se resetea
            en {seleccionada.reseteoMin} min.
          </p>
          <button
            type="button"
            onClick={() => setSeleccionada(null)}
            className="mt-3 rounded-lg border border-primary-500 bg-primary-100 px-3 py-1 text-sm hover:bg-primary-500"
          >
            Cerrar
          </button>
        </aside>
      )}
    </main>
  );
}

export default App;
