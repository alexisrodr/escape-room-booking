import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelarReserva } from '../api/reservas';

export function useCancelarReserva() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelarReserva,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reservas'] }),
  });
}
