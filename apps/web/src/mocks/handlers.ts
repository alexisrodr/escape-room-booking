import { delay, http, HttpResponse } from 'msw';
import type { Reserva, Sala } from '@escape/shared';
import { salasDemo } from '../data/salas';

const salas: Sala[] = salasDemo;

const reservas: Reserva[] = [
  {
    id: 1,
    salaId: 1,
    usuarioId: 1,
    inicio: '2026-12-28T21:00:00Z',
    fin: '2026-12-28T22:00:00Z',
    jugadores: 4,
    precioTotal: 32000,
    estado: 'confirmada',
  },
];

export const handlers = [
  http.get('/api/salas', async () => {
    await delay(600);
    return HttpResponse.json(salas);
  }),

  http.get('/api/salas/:id', async ({ params }) => {
    await delay(400);
    const sala = salas.find((s) => s.id === Number(params.id));
    if (!sala) {
      return HttpResponse.json(
        { error: 'Sala no encontrada' },
        { status: 404 },
      );
    }
    return HttpResponse.json(sala);
  }),

  http.get('/api/reservas', async () => {
    await delay(400);
    return HttpResponse.json(reservas);
  }),
];
