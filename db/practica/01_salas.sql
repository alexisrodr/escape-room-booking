DROP TABLE IF EXISTS salas;

CREATE TABLE salas (
  id                 integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre             text           NOT NULL,
  dificultad         integer        NOT NULL,
  min_jugadores      integer        NOT NULL,
  max_jugadores      integer        NOT NULL,
  duracion_min       integer        NOT NULL,
  precio_por_jugador numeric(10, 2) NOT NULL,
  activa             boolean        NOT NULL DEFAULT true
);

INSERT INTO salas
  (nombre, dificultad, min_jugadores, max_jugadores, duracion_min, precio_por_jugador, activa)
VALUES
  ('La Cripta del Faraón',   3, 2, 6, 60, 9500.00,  true),
  ('Laboratorio Z',          5, 3, 5, 75, 12000.00, true),
  ('El Tesoro Pirata',       2, 2, 8, 60, 8000.00,  true),
  ('Asilo Abandonado',       4, 2, 6, 90, 11000.00, true),
  ('Misión Espacial',        3, 3, 6, 60, 10500.00, true),
  ('La Biblioteca Prohibida',4, 2, 4, 75, 11500.00, false);

INSERT INTO salas
  (nombre, dificultad, min_jugadores, max_jugadores, duracion_min, precio_por_jugador)
VALUES
  ('La Cripta del Faraón 2 Returns',   3, 2, 6, 60, 9500.00);