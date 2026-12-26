import { useQuery } from '@tanstack/react-query';
import { traerReservas } from '../api/reservas';


export function useReservas() {
  return useQuery({
    queryKey: ['reservas'],
    queryFn: traerReservas,
  });
}
