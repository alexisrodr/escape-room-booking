import {
  CancelarReservaSchema,
  CrearReservaSchema,
  ReservaSchema,
  mostrarErrores,
  type CrearReserva,
} from '@escape/shared';
import { getJson, patchJson, postJson } from './cliente';

export async function traerReservas() {
  const datos = await getJson('/api/reservas');
  const resultado = ReservaSchema.array().safeParse(datos);
  if (!resultado.success) {
    throw new Error(`Respuesta inválida: ${mostrarErrores(resultado.error)}`);
  }
  return resultado.data;
}

export async function crearReserva(datos: CrearReserva) {
  // Validamos lo que enviamos: si el cliente se equivoca, falla antes de la red.
  const entrada = CrearReservaSchema.parse(datos);
  const respuesta = await postJson('/api/reservas', entrada);
  const resultado = ReservaSchema.safeParse(respuesta);
  if (!resultado.success) {
    throw new Error(`Respuesta inválida: ${mostrarErrores(resultado.error)}`);
  }
  return resultado.data;
}

export async function cancelarReserva(id: number) {
  const cuerpo = CancelarReservaSchema.parse({ estado: 'cancelada' });
  const respuesta = await patchJson(`/api/reservas/${id}`, cuerpo);
  const resultado = ReservaSchema.safeParse(respuesta);
  if (!resultado.success) {
    throw new Error(`Respuesta inválida: ${mostrarErrores(resultado.error)}`);
  }
  return resultado.data;
}
