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

## Decisiones de diseño

- **`fin` incluye el tiempo de reseteo.** Se guarda como `inicio + duracion_min + reseteo_min` de la sala. Así el intervalo `[inicio, fin)` es el tiempo completo que la sala queda ocupada, y la regla de solapamiento solo necesita las columnas de `reservas` (`a.inicio < b.fin AND b.inicio < a.fin`), sin unir con `salas`. También permite que la base impida solapamientos por sí sola. Costo: `fin` ya no es la hora en que termina el juego.
- **`precio_total` se guarda y no se calcula.** El precio por jugador de una sala puede cambiar con el tiempo, y las reservas ya hechas deben conservar lo que se cobró al reservar. Es una desnormalización consciente: el dato es una foto del momento de la reserva.
- **`estado` es `text` con `CHECK` y no un `ENUM`.** Los valores permitidos son `confirmada` y `cancelada`, con `confirmada` por defecto. Un `CHECK` es más fácil de modificar que un tipo `ENUM`, y evita una tabla extra para dos valores.
- **`email` es `citext`.** Compara sin distinguir mayúsculas de minúsculas, así `Ana@Gmail.com` y `ana@gmail.com` cuentan como el mismo email y la restricción `UNIQUE` los rechaza. Requiere `CREATE EXTENSION citext`, que está al principio de `schema.sql`.
- **Las claves primarias se llaman `id` en todas las tablas.** Coincide con los schemas de Zod de `@escape/shared`, así las consultas no necesitan alias.

### Pendientes

- Restricciones de valores (`CHECK` de dificultad, rango de jugadores y `fin > inicio`) y `ON DELETE`.
- Impedir solapamientos desde la base.
- Si el `reseteo_min` de una sala cambia, la hora de fin del juego de las reservas antiguas no se puede reconstruir restando el valor actual. Decidir si hace falta guardarla aparte.

## Diagrama

```mermaid
erDiagram
    USUARIOS ||--o{ RESERVAS : "hace"
    SALAS    ||--o{ RESERVAS : "recibe"

    USUARIOS {
        integer id PK
        text nombre
        citext email UK
        timestamptz creado_en
    }

    SALAS {
        integer id PK
        text nombre UK
        text tematica
        integer dificultad
        integer duracion_min
        integer reseteo_min
        integer min_jugadores
        integer max_jugadores
        numeric precio_por_jugador
        timestamptz creado_en
    }

    RESERVAS {
        integer id PK
        integer sala_id FK
        integer usuario_id FK
        timestamptz inicio
        timestamptz fin
        integer jugadores
        numeric precio_total
        text estado
        timestamptz creado_en
    }
```
