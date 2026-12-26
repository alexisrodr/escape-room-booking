import type { Sala } from '@escape/shared';
import { z } from 'zod';

export function crearEsquemaReserva(
  sala: Pick<Sala, 'minJugadores' | 'maxJugadores'>,
) {
  return z
    .object({
      jugadores: z
        .number({ error: 'Ingresá la cantidad de jugadores' })
        .int('Tiene que ser un número entero')
        .min(sala.minJugadores, `Mínimo ${sala.minJugadores} jugadores`)
        .max(sala.maxJugadores, `Máximo ${sala.maxJugadores} jugadores`),
      fecha: z.string().min(1, 'Elegí una fecha'),
      hora: z.string().min(1, 'Elegí una hora'),
    })
    .refine(
      ({ fecha, hora }) => {
        const momento = new Date(`${fecha}T${hora}`).getTime();
        // Si la fecha o la hora faltan, ya hay otro mensaje: no sumamos este.
        return Number.isNaN(momento) || momento > Date.now();
      },
      { message: 'La reserva tiene que ser a futuro', path: ['hora'] },
    );
}

export type DatosFormulario = z.infer<ReturnType<typeof crearEsquemaReserva>>;

// El navegador devuelve fecha y hora locales; el servidor espera UTC.
export function aInicioUtc(fecha: string, hora: string): string {
  return new Date(`${fecha}T${hora}`).toISOString();
}
