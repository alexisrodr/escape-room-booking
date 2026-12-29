-- 1. Resumen de precios de las salas
SELECT count(*)                          AS cantidad,
       min(precio_por_jugador)           AS minimo,
       max(precio_por_jugador)           AS maximo,
       round(avg(precio_por_jugador), 2) AS promedio
FROM salas;
-- 6 | 8000.00 | 12000.00 | 10416.67

-- 2. Salas por dificultad
SELECT dificultad, count(*) AS cantidad, round(avg(precio_por_jugador), 2) AS precio_promedio
FROM salas
GROUP BY dificultad
ORDER BY dificultad;
-- 2|1|8000.00  3|2|10000.00  4|2|11250.00  5|1|12000.00

-- 3. Reservas por sala (todas las que hay)
SELECT sala_id, count(*) AS reservas
FROM reservas
GROUP BY sala_id
ORDER BY sala_id;
-- 1|3  2|3  3|4  4|2  5|2

-- 4. Ingresos por sala (solo confirmadas), de mayor a menor
SELECT sala_id, count(*) AS reservas, sum(precio_total) AS ingresos
FROM reservas
WHERE estado = 'confirmada'
GROUP BY sala_id
ORDER BY ingresos DESC;
-- 3|4|160000.00  1|3|123500.00  2|2|108000.00  4|2|88000.00  5|1|31500.00

-- 5. El error clásico: una columna sin agrupar ni agregar
SELECT sala_id, estado, count(*) FROM reservas GROUP BY sala_id;
-- ERROR: column "reservas.estado" must appear in the GROUP BY clause...

-- 5b. Arreglo: agrupar por las dos
SELECT sala_id, estado, count(*) AS cantidad
FROM reservas
GROUP BY sala_id, estado
ORDER BY sala_id, estado;

-- 6. DISTINCT
SELECT DISTINCT estado FROM reservas;
SELECT count(DISTINCT usuario_id) AS usuarios_que_reservaron FROM reservas;
-- 5

-- 7. HAVING: salas con al menos 3 reservas confirmadas
SELECT sala_id, count(*) AS confirmadas
FROM reservas
WHERE estado = 'confirmada'
GROUP BY sala_id
HAVING count(*) >= 3
ORDER BY sala_id;
-- 1|3  3|4

-- 8. FILTER: total y canceladas por sala, en una sola consulta
SELECT sala_id,
       count(*) AS total,
       count(*) FILTER (WHERE estado = 'cancelada') AS canceladas
FROM reservas
GROUP BY sala_id
ORDER BY sala_id;
-- 1|3|0  2|3|1  3|4|0  4|2|0  5|2|1