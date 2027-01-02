CREATE EXTENSION IF NOT EXISTS citext;
CREATE EXTENSION IF NOT EXISTS btree_gist;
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
  creado_en timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT salas_dificultad_rango CHECK (dificultad BETWEEN 1 AND 5),
  CONSTRAINT salas_duracion_positiva CHECK (duracion_min > 0),
  CONSTRAINT salas_reseteo_no_negativo CHECK (reseteo_min >= 0),
  CONSTRAINT salas_jugadores_positivo CHECK (min_jugadores >= 1),
  CONSTRAINT salas_jugadores_rango CHECK (min_jugadores <= max_jugadores),
  CONSTRAINT salas_precio_no_negativo CHECK (precio_por_jugador >= 0)
);

CREATE TABLE reservas (
  id  integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sala_id integer NOT NULL REFERENCES salas(id) ON DELETE RESTRICT,
  usuario_id integer NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT,
  inicio timestamptz NOT NULL,
  fin timestamptz NOT NULL,
  jugadores integer NOT NULL,
  precio_total numeric(10, 2) NOT NULL,
  estado text NOT NULL CONSTRAINT reservas_estado_valido CHECK (estado IN ('confirmada', 'cancelada')) DEFAULT 'confirmada',
  creado_en timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT reservas_jugadores_positivo CHECK (jugadores > 0),
  CONSTRAINT reservas_tiempo_rango CHECK (inicio < fin),
  CONSTRAINT reservas_precio_no_negativo CHECK (precio_total >= 0),
  CONSTRAINT reservas_sin_solapamiento EXCLUDE USING gist (
    sala_id WITH =,
    tstzrange(inicio, fin) WITH &&
  ) WHERE (estado <> 'cancelada')
);