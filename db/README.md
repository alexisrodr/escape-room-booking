# Base de datos

PostgreSQL instalado de forma local, con la base `escape_room`.

## Requisitos

- PostgreSQL (se verifica con `psql --version`)

## Crear la base (una sola vez)

```bash
createdb -U postgres escape_room
```

## Conectarse

```bash
psql -U postgres -d escape_room
```

## Ejecutar un script

Desde la raíz del repo:

```bash
psql -U postgres -d escape_room -f db/practica/01_salas.sql
```

O desde dentro de `psql`, con `\i db/practica/01_salas.sql`.

## Practica

Los scripts de `db/practica/` son ejercicios de aprendizaje, no el esquema final.
