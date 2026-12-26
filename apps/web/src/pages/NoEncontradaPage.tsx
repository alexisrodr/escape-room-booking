import { Link } from 'react-router';

export function NoEncontradaPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <p className="mt-2 text-slate-600">La dirección que buscás no existe.</p>
      <Link to="/salas" className="mt-4 inline-block text-indigo-600 underline">
        Ver las salas
      </Link>
    </div>
  );
}