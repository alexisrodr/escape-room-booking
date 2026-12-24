import { useEffect, useState } from 'react';

export function useDebouncedValue(valor: string, ms: number): string {
  const [retrasado, setRetrasado] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setRetrasado(valor), ms);
    return () => clearTimeout(id);
  }, [valor, ms]);

  return retrasado;
}
