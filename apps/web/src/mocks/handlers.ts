import { delay, http, HttpResponse } from 'msw';
import {
  CancelarReservaSchema,
  CrearReservaSchema,
  type Reserva,
  type Sala,
} from '@escape/shared';
import { salasDemo } from '../data/salas';

const salas: Sala[] = salasDemo;

// Fecha UTC relativa a hoy, a la hora indicada. Negativo = pasado.
function enDias(dias: number, horaUtc: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + dias);
  d.setUTCHours(horaUtc, 0, 0, 0);
  return d.toISOString();
}

// Arma una reserva con las mismas reglas que aplica el servidor.
function armarReserva(
  id: number,
  sala: Sala,
  jugadores: number,
  inicio: string,
): Reserva {
  const ini = new Date(inicio).getTime();
  return {
    id,
    salaId: sala.id,
    jugadores,
    inicio,
    fin: new Date(ini + sala.duracionMin * 60_000).toISOString(),
    precioTotal: sala.precioPorJugador * jugadores,
    estado: 'confirmada',
    usuarioId: 1,
  };
}

const primeraSala = salas[0];
const reservas: Reserva[] = primeraSala
  ? [
      armarReserva(1, primeraSala, primeraSala.minJugadores, enDias(-30, 18)), // pasada
      armarReserva(2, primeraSala, primeraSala.minJugadores, enDias(3, 18)), // futura
    ]
  : [];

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
      return HttpResponse.json(
        { mensaje: 'Sala inexistente' },
        { status: 404 },
      );
    }
    if (jugadores < sala.minJugadores || jugadores > sala.maxJugadores) {
      return HttpResponse.json(
        { mensaje: 'Cantidad de jugadores no permitida' },
        { status: 400 },
      );
    }

    // El servidor calcula fin, precio y estado: el cliente no los manda.
    const ini = new Date(inicio).getTime();
    const fin = ini + sala.duracionMin * 60_000;

    const ocupada = reservas.some(
      (r) =>
        r.estado !== 'cancelada' &&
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
      usuarioId: 1,
    };
    reservas.push(nueva);
    return HttpResponse.json(nueva, { status: 201 });
  }),

  http.patch('/api/reservas/:id', async ({ params, request }) => {
    await delay(600);

    const id = Number(params.id);

    const parseo = CancelarReservaSchema.safeParse(
      await request.json().catch(() => null),
    );
    if (!parseo.success) {
      return HttpResponse.json({ mensaje: 'Datos inválidos' }, { status: 400 });
    }

    const reserva = reservas.find((r) => r.id === id);
    if (!reserva) {
      return HttpResponse.json(
        { mensaje: 'Reserva inexistente' },
        { status: 404 },
      );
    }

    // Idempotente: cancelar algo ya cancelado no es un error.
    if (reserva.estado === 'cancelada') {
      return HttpResponse.json(reserva);
    }

    if (new Date(reserva.inicio).getTime() <= Date.now()) {
      return HttpResponse.json(
        { mensaje: 'La reserva ya comenzó' },
        { status: 409 },
      );
    }

    reserva.estado = 'cancelada';
    return HttpResponse.json(reserva);
  }),
];
