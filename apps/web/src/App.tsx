import type { Sala } from '@escape/shared';
import SalaCard from './components/SalaCard';
import { salasDemo } from './data/salas';
import { useState } from 'react';

function App() {
  const [seleccionada, setSeleccionada] = useState<Sala | null>(null);

  function seleccionar(id: number) {
    setSeleccionada(salasDemo.find((s) => s.id === id) ?? null);
  }

  return (
    <main>
      <h1 className='font-bold text-center text-4xl mb-10'>Escape Rooms</h1>
      {salasDemo.length > 0 ? (
        <section className="grid gap-1.5 grid-cols-4 place-content-center">
          {salasDemo.map((s) => (
            <SalaCard
              key={s.id}
              sala={s}
              seleccionada={seleccionada?.id === s.id}
              onSeleccionar={seleccionar}
            />
          ))}
        </section>
      ) : (
        <p>No se encontraron salas.</p>
      )}
      {seleccionada && (
        <aside className='my-10 text-center'>
          <h2>{seleccionada.nombre}</h2>
          <p>
            Cada turno dura {seleccionada.duracionMin} min y la sala se resetea
            en {seleccionada.reseteoMin} min.
          </p>
          <button type="button" onClick={() => setSeleccionada(null)}>
            Cerrar
          </button>
        </aside>
      )}
    </main>
  );
}

export default App;
