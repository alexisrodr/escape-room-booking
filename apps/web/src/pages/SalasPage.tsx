import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useSalas } from "../hooks/useSalas";
import { Cargando } from "../components/Cargando";
import { ErrorMensaje } from "../components/ErrorMensaje";
import { SinResultados } from "../components/SinResultados";
import SalaCard from "../components/SalaCard";
import { Filtros } from "../components/Filtros";



export const SalasPage = () => {

  const [texto, setTexto] = useState('');
  const [dificultad, setDificultad] = useState<number | 'todas'>('todas');
  const [jugadores, setJugadores] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const textoRetrasado = useDebouncedValue(texto, 300);
  const { data: salas, isPending, isError, error, refetch } = useSalas();
  const todas = salas ?? [];

  const salasFiltradas = todas.filter((sala) => {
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

  function limpiarFiltros() {
    setTexto('');
    setDificultad('todas');
    setJugadores('');
    inputRef.current?.focus();
  }

  let contenido: ReactNode;

  if (isPending) {
    contenido = <Cargando />;
  } else if (isError) {
    contenido = (
      <ErrorMensaje mensaje={error.message} onReintentar={() => refetch()} />
    );
  } else if (salasFiltradas.length === 0) {
    contenido = <SinResultados onLimpiar={limpiarFiltros} />;
  } else {
    contenido = (
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {salasFiltradas.map((sala) => (
          <SalaCard
            key={sala.id}
            sala={sala}
          />
        ))}
      </section>
    );
  }


  return (
    <main>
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
        Mostrando {salasFiltradas.length} de {todas.length} salas
      </p>

      {!isPending && !isError && (
        <p className="mb-4 text-sm text-slate-600">
          Mostrando {salasFiltradas.length} de {todas.length} salas
        </p>
      )}

      {contenido}

    </main>
  )
}
