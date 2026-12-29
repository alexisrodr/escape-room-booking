DROP TABLE IF EXISTS reservas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre text NOT NULL,
  email  text NOT NULL
);

CREATE TABLE reservas (
  id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sala_id      integer        NOT NULL,
  usuario_id   integer        NOT NULL,
  inicio       timestamptz    NOT NULL,
  jugadores    integer        NOT NULL,
  precio_total numeric(10, 2) NOT NULL,
  estado       text           NOT NULL DEFAULT 'confirmada'
);

INSERT INTO usuarios (nombre, email) VALUES
  ('Ana Pérez',   'ana@gmail.com'),
  ('Bruno Díaz',  'bruno@outlook.com'),
  ('Carla Gómez', 'carla@gmail.com'),
  ('Diego Ruiz',  'diego@gmail.com'),
  ('Elena Sosa',  'elena@empresa.com');

INSERT INTO reservas (sala_id, usuario_id, inicio, jugadores, precio_total, estado) VALUES
  (1, 1, '2026-12-18 18:00-03', 4, 38000, 'confirmada'),
  (1, 2, '2026-12-20 20:00-03', 3, 28500, 'confirmada'),
  (2, 3, '2026-12-19 19:00-03', 5, 60000, 'confirmada'),
  (2, 1, '2026-12-26 21:00-03', 3, 36000, 'cancelada'),
  (3, 2, '2026-12-21 17:00-03', 6, 48000, 'confirmada'),
  (3, 4, '2026-12-27 16:00-03', 4, 32000, 'confirmada'),
  (3, 5, '2026-12-30 18:00-03', 8, 64000, 'confirmada'),
  (4, 3, '2026-12-22 20:00-03', 2, 22000, 'confirmada'),
  (4, 1, '2027-01-02 19:00-03', 6, 66000, 'confirmada'),
  (5, 4, '2026-12-28 18:00-03', 3, 31500, 'confirmada'),
  (5, 2, '2027-01-03 20:00-03', 4, 42000, 'cancelada'),
  (1, 5, '2027-01-05 18:00-03', 6, 57000, 'confirmada'),
  (2, 4, '2027-01-08 21:00-03', 4, 48000, 'confirmada'),
  (3, 3, '2027-01-09 17:00-03', 2, 16000, 'confirmada');