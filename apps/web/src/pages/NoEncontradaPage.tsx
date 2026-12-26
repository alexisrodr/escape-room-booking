import { Link } from 'react-router';
import { claseBotonPrimario } from '../components/estilos';

export function NoEncontradaPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold text-white">Página no encontrada</h1>
      <p className="mt-2 text-slate-300">La dirección que buscás no existe.</p>
      <Link to="/salas" className={`mt-6 inline-block ${claseBotonPrimario}`}>
        Ver las salas
      </Link>
    </div>
  );
}
