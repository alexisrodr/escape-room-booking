# Notas de diseño

Notas de trabajo del esquema del proyecto 1 (gestor de reservas de salas de escape). La versión resumida está en `README.md`, en «Decisiones de diseño».

## Tablas y relaciones

- `usuarios`: quién reserva.
- `salas`: las salas de escape y sus reglas (duración, reseteo, jugadores, precio).
- `reservas`: una sala reservada por un usuario en un horario.

Relaciones, ambas de uno a muchos:

- Un usuario tiene muchas reservas. La FK `usuario_id` va en `reservas`.
- Una sala tiene muchas reservas. La FK `sala_id` va en `reservas`.

No hay relaciones de muchos a muchos por ahora. Si en el futuro una sala tuviera varias etiquetas, haría falta una tabla puente (`salas_etiquetas`).

## Tipos elegidos

| Dato              | Tipo                                   | Por qué                                                                                             |
| ----------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Claves primarias  | `integer GENERATED ALWAYS AS IDENTITY` | Autoincrementales estándar de Postgres.                                                             |
| Textos            | `text`                                 | Sin límite artificial de largo.                                                                     |
| Email             | `citext`                               | Se compara sin distinguir mayúsculas, así `UNIQUE` evita duplicados como `Ana@x.com` y `ana@x.com`. |
| Precios y totales | `numeric(10, 2)`                       | Dinero exacto, sin errores de redondeo de `float`.                                                  |
| Fechas y horarios | `timestamptz`                          | Guarda un instante absoluto y se muestra en la zona de la sesión.                                   |
| Estado            | `text` con `CHECK`                     | Más fácil de modificar que un `ENUM`.                                                               |

## Decisiones de la tabla `reservas`

1. **¿Qué columnas apuntan a otras tablas?** `sala_id` y `usuario_id`, ambas `integer NOT NULL` con FK. Todavía sin `ON DELETE`: se decide en el Día 6.
2. **¿Se guarda `fin` o se calcula?** Se guarda. Vale `inicio + duracion_min + reseteo_min` de la sala. Es una foto del momento de la reserva y permite que la regla de solapamiento use solo columnas de `reservas`.
3. **¿Se guarda `precio_total` o se calcula?** Se guarda. El precio por jugador de una sala puede cambiar, y las reservas hechas deben conservar lo que se acordó.
4. **¿Cómo se representa el estado?** `text` con `CHECK (estado IN ('confirmada', 'cancelada'))` y `confirmada` por defecto.

## Revisión de 3FN

| Tabla      | ¿Todo depende de la clave?                                    | ¿Hay listas en una celda? | ¿Hay datos repetidos que deberían estar en otra tabla?                                                                                                                                                                            |
| ---------- | ------------------------------------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `usuarios` | Sí. `nombre` y `creado_en` dependen de `id`.                  | No.                       | No.                                                                                                                                                                                                                               |
| `salas`    | Sí. Todas las columnas describen a la sala.                   | No.                       | Posiblemente `tematica`, que es un texto que puede repetirse entre salas. Hoy no viola 3FN. Si una sala tuviera varias temáticas, o cada temática necesitara datos propios, pasaría a una tabla `tematicas` o a una tabla puente. |
| `reservas` | Sí, con dos excepciones documentadas: `fin` y `precio_total`. | No.                       | No. Los datos de la sala y del usuario se referencian con FK, no se repiten.                                                                                                                                                      |

`fin` y `precio_total` son datos derivados (de la duración, el reseteo, el precio y la cantidad de jugadores), pero se guardan a propósito porque son fotos del momento de la reserva. Es una desnormalización consciente.

El campo `estado` repite sus dos valores en cada fila. No es una violación, porque es un dominio chico y fijo restringido por el `CHECK`.

## Pendientes

- Restricciones de valores: dificultad entre 1 y 5, `min_jugadores <= max_jugadores`, `fin > inicio`, precios y duraciones positivos.
- Elegir y justificar el comportamiento de `ON DELETE` en las dos FK.
- Impedir solapamientos desde la base (`EXCLUDE` con `btree_gist`).
- Que `jugadores` esté entre `min_jugadores` y `max_jugadores` de la sala. Es una regla entre dos tablas, así que no la resuelve un `CHECK` común y queda para la API.
- Si cambia el `reseteo_min` de una sala, la hora de fin del juego de las reservas antiguas no se puede reconstruir restando el valor actual. Decidir si hace falta guardarla aparte.
- El handler de MSW calcula `fin` como `inicio + duracionMin`, sin reseteo. Alinearlo cuando se conecte la web con la API real.
