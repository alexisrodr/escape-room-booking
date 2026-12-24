import { useEffect, useState } from 'react';

export function Reloj() {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000);

    return () => {
      console.log('limpiando intervalo');
      clearInterval(id);
    };
  }, []);

  return (
    <p className="text-sm text-slate-400">
      {ahora.toLocaleTimeString('es-AR')}
    </p>
  );
}
