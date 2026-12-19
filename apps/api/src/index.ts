import { SalaSchema, mostrarErrores, type Sala } from '@escape/shared';

const sala: Sala = {
  id: 1,
  nombre: 'La Cripta',
  tematica: 'Terror',
  dificultad: 4,
  duracionMin: 60,
  reseteoMin: 15,
  minJugadores: 2,
  maxJugadores: 6,
  precioPorJugador: 8000,
};

const resultado = SalaSchema.safeParse(sala);
console.log(
  resultado.success ? 'sala válida' : mostrarErrores(resultado.error),
);

const mal: number = 'hola';