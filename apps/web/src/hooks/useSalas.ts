import { useQuery } from '@tanstack/react-query';
import { traerSalas } from '../api/salas';

export function useSalas() {
  return useQuery({
    queryKey: ['salas'],
    queryFn: traerSalas,
  });
}
