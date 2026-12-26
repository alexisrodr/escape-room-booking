import { delay, http, HttpResponse } from 'msw';
import { CrearReservaSchema, type Reserva, type Sala } from '@escape/shared';
import { salasDemo } from '../data/salas';

const reservas: Reserva[] = [];

const salas: Sala[] = salasDemo;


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

 http.post('/api/reservas', async ({ request }) => {
  await delay(600);

  const parseo = CrearReservaSchema.safeParse(await request.json());
  if (!parseo.success) {
    return HttpResponse.json({ mensaje: 'Datos inválidos' }, { status: 400 });
  }
  const { salaId, jugadores, inicio } = parseo.data;

  const sala = salas.find((s) => s.id === salaId); // tu array de salas del handler
  if (!sala) {
    return HttpResponse.json({ mensaje: 'Sala inexistente' }, { status: 404 });
  }
  if (jugadores < sala.minJugadores || jugadores > sala.maxJugadores) {
    return HttpResponse.json({ mensaje: 'Cantidad de jugadores no permitida' }, { status: 400 });
  }

  // El servidor calcula fin, precio y estado: el cliente no los manda.
  const ini = new Date(inicio).getTime();
  const fin = ini + sala.duracionMin * 60_000;

  const ocupada = reservas.some(
    (r) =>
      r.salaId === salaId &&
      ini < new Date(r.fin).getTime() &&
      fin > new Date(r.inicio).getTime(),
  );
  if (ocupada) {
    return HttpResponse.json({ mensaje: 'Horario ocupado' }, { status: 409 });
  }

  const nueva: Reserva = {
    id: reservas.length + 1,
    salaId,
    jugadores,
    inicio,
    fin: new Date(fin).toISOString(),
    precioTotal: sala.precioPorJugador * jugadores,
    estado: 'confirmada',
    usuarioId: 1
  };
  reservas.push(nueva);
  return HttpResponse.json(nueva, { status: 201 });
}),
];
