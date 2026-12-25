import { mostrarErrores, SalaSchema, type Sala } from '@escape/shared';
import { getJson } from './cliente';

const SalasSchema = SalaSchema.array();

export async function traerSalas(): Promise<Sala[]> {
  const datos = await getJson('/api/salas');
  const r = SalasSchema.safeParse(datos);

  if (!r.success) {
    throw new Error(
      `Respuesta inválida de /api/salas: ${mostrarErrores(r.error).join('; ')}`,
    );
  }

  return r.data;
}

export async function traerSala(id: number): Promise<Sala> {
  const datos = await getJson(`/api/salas/${id}`);
  const r = SalaSchema.safeParse(datos);

  if (!r.success) {
    throw new Error(
      `Respuesta inválida de /api/salas/${id}: ${mostrarErrores(r.error).join('; ')}`,
    );
  }

  return r.data;
}
