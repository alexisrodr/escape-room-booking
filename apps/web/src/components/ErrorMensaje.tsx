type ErrorMensajeProps = {
  mensaje: string;
  onReintentar: () => void;
  titulo?: string;
};

export function ErrorMensaje({
  mensaje,
  onReintentar,
  titulo = 'No pudimos cargar los datos',
}: ErrorMensajeProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4">
      <p className="font-medium text-red-800">{titulo}</p>
      <p className="mt-1 text-sm text-red-700">{mensaje}</p>
      <button
        type="button"
        onClick={onReintentar}
        className="mt-3 rounded-lg bg-red-700 px-3 py-2 text-sm font-medium text-white hover:bg-red-600"
      >
        Reintentar
      </button>
    </div>
  );
}
