import { useMutation, useQueryClient } from '@tanstack/react-query';
import { crearReserva } from '../api/reservas';

export function useCrearReserva() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: crearReserva,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['reservas'] }),
  });
}