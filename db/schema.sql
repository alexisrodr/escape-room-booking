CREATE EXTENSION IF NOT EXISTS citext;
DROP TABLE IF EXISTS reservas, usuarios, salas;

CREATE TABLE usuarios (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre text NOT NULL,
  email citext NOT NULL UNIQUE,
  creado_en timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE salas (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre text NOT NULL UNIQUE,
  tematica text NOT NULL,
  dificultad integer NOT NULL,
  duracion_min integer NOT NULL,
  reseteo_min integer NOT NULL,
  min_jugadores integer NOT NULL,
  max_jugadores integer NOT NULL,
  precio_por_jugador numeric(10, 2) NOT NULL,
  creado_en timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE reservas (
  id  integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sala_id integer NOT NULL REFERENCES salas(id),
  usuario_id integer NOT NULL REFERENCES usuarios(id),
  inicio timestamptz NOT NULL,
  fin timestamptz NOT NULL,
  jugadores integer NOT NULL,
  precio_total numeric(10, 2) NOT NULL,
  estado text NOT NULL CHECK (estado IN ('confirmada', 'cancelada')) DEFAULT 'confirmada',
  creado_en timestamptz NOT NULL DEFAULT now()
);