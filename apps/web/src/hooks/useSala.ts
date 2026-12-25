import { useQuery } from '@tanstack/react-query';
import { traerSala } from '../api/salas';

export function useSala(id: number) {
  return useQuery({
    queryKey: ['salas', id],
    queryFn: () => traerSala(id),
  });
}
