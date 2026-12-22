import type { Sala } from '@escape/shared';

export const salasDemo: Sala[] = [
  {
    id: 1,
    nombre: 'La Cripta',
    tematica: 'Terror',
    dificultad: 4,
    duracionMin: 60,
    reseteoMin: 15,
    minJugadores: 2,
    maxJugadores: 6,
    precioPorJugador: 8000,
  },
  {
    id: 2,
    nombre: 'Misión Orbital',
    tematica: 'Ciencia ficción',
    dificultad: 3,
    duracionMin: 60,
    reseteoMin: 15,
    minJugadores: 2,
    maxJugadores: 5,
    precioPorJugador: 7500,
  },
  {
    id: 3,
    nombre: 'El Banco',
    tematica: 'Robo',
    dificultad: 5,
    duracionMin: 75,
    reseteoMin: 20,
    minJugadores: 3,
    maxJugadores: 8,
    precioPorJugador: 9000,
  },
];
