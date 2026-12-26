import { claseBotonPrimario } from './estilos';

type Props = {
  mensaje: string;
  onReintentar: () => void;
  titulo?: string;
};

export function ErrorMensaje({
  mensaje,
  onReintentar,
  titulo = 'No pudimos cargar los datos',
}: Props) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-primary-100 bg-primary-900 p-6"
    >
      <h2 className="text-lg font-semibold text-red-300">{titulo}</h2>
      <p className="mt-1 text-sm text-slate-300">{mensaje}</p>
      <button
        type="button"
        onClick={onReintentar}
        className={`mt-4 ${claseBotonPrimario}`}
      >
        Reintentar
      </button>
    </div>
  );
}
